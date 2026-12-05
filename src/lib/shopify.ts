/**
 * Shopify Storefront API adapter.
 *
 * facelove-cosmetics.com runs on Shopify, so this is how the concept would plug into the real store:
 * products are looked up by their real handle (see src/data/catalog.js), the bag becomes a Shopify cart,
 * and "Place order" hands the customer to Shopify's own checkout. Nothing here runs unless both
 * VITE_SHOPIFY_DOMAIN and VITE_SHOPIFY_STOREFRONT_TOKEN are set at build time. The Storefront token is
 * the public, read-and-cart-only kind that Shopify designs for browsers; no admin key ever ships here.
 */

const DOMAIN = import.meta.env.VITE_SHOPIFY_DOMAIN as string | undefined;
const TOKEN = import.meta.env.VITE_SHOPIFY_STOREFRONT_TOKEN as string | undefined;
const VERSION = '2025-10';

export const shopifyEnabled = (): boolean => Boolean(DOMAIN && TOKEN);

type GqlError = { message: string };
type UserError = { field?: string[] | null; message: string };

async function gql<T>(query: string, variables: Record<string, unknown> = {}): Promise<T> {
  if (!shopifyEnabled()) throw new Error('Shopify is not connected in this build.');
  const res = await fetch(`https://${DOMAIN}/api/${VERSION}/graphql.json`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Shopify-Storefront-Access-Token': TOKEN as string },
    body: JSON.stringify({ query, variables })
  });
  if (!res.ok) throw new Error(`Storefront API ${res.status}`);
  const body = (await res.json()) as { data?: T; errors?: GqlError[] };
  if (body.errors?.length) throw new Error(body.errors.map(e => e.message).join('; '));
  return body.data as T;
}

export type Variant = {
  id: string;
  title: string;
  availableForSale: boolean;
  price: { amount: string; currencyCode: string };
};

/** Variants of a product by its real handle, so a shade picked in the concept maps to a Shopify variant. */
export async function variantsByHandle(handle: string): Promise<Variant[]> {
  const data = await gql<{ product: { variants: { nodes: Variant[] } } | null }>(
    `query Variants($handle: String!) {
      product(handle: $handle) { variants(first: 25) { nodes { id title availableForSale price { amount currencyCode } } } }
    }`,
    { handle }
  );
  return data.product?.variants.nodes ?? [];
}

/** Picks the variant whose title matches the shade, else the first one for sale. */
export function pickVariant(variants: Variant[], shade?: string): Variant | undefined {
  const want = (shade || '').toLowerCase();
  return (
    variants.find(v => want && v.title.toLowerCase().includes(want)) ??
    variants.find(v => v.availableForSale) ??
    variants[0]
  );
}

export type BagLine = { handle: string; shade?: string; qty: number };

/** Turns the concept bag into a Shopify cart and returns the hosted checkout URL. */
export async function checkoutUrlFor(lines: BagLine[], note?: string): Promise<string> {
  const resolved = await Promise.all(
    lines.map(async l => {
      const v = pickVariant(await variantsByHandle(l.handle), l.shade);
      if (!v) throw new Error(`No variant for ${l.handle}`);
      return { merchandiseId: v.id, quantity: l.qty };
    })
  );
  const data = await gql<{ cartCreate: { cart: { checkoutUrl: string } | null; userErrors: UserError[] } }>(
    `mutation Cart($lines: [CartLineInput!]!, $note: String) {
      cartCreate(input: { lines: $lines, note: $note }) { cart { checkoutUrl } userErrors { field message } }
    }`,
    { lines: resolved, note }
  );
  const { cart, userErrors } = data.cartCreate;
  if (userErrors.length || !cart) throw new Error(userErrors.map(e => e.message).join('; ') || 'Cart was not created');
  return cart.checkoutUrl;
}
