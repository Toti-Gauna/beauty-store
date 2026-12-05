/**
 * A small runtime for Design Component templates, on top of Preact.
 *
 * Each artboard imported from the design canvas is an HTML template plus a logic class. The template uses
 * `{{ path }}` holes (dotted lookups into the object `renderVals()` returns), `<sc-for list as>` loops,
 * `<sc-if value>` branches and `<dc-import name>` child components. This file parses a template once and renders it
 * to Preact vnodes on every render, so the design and the shipped site share the same source.
 */
import { Component, h, type ComponentChildren, type ComponentType, type VNode } from 'preact';

type El = { t: 1; tag: string; attrs: [string, string][]; kids: Node[] };
type Txt = { t: 3; v: string };
type Node = El | Txt;
type Scope = Record<string, unknown>[];

const VOID = new Set([
  'area',
  'base',
  'br',
  'col',
  'embed',
  'hr',
  'img',
  'input',
  'link',
  'meta',
  'source',
  'track',
  'wbr'
]);
const ENT: Record<string, string> = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: ' ',
  mdash: '—',
  ndash: '–',
  middot: '·',
  rarr: '→',
  larr: '←',
  times: '×'
};
const decode = (s: string) =>
  s.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (m, e: string) => {
    if (e[0] === '#')
      return String.fromCodePoint(e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10));
    return ENT[e] ?? m;
  });

/** Parses the well-formed markup of a template into a light tree, keeping attribute case (onClick, viewBox). */
export function parse(src: string): Node[] {
  const root: El = { t: 1, tag: '#root', attrs: [], kids: [] };
  const stack: El[] = [root];
  const tagRe =
    /<!--[\s\S]*?-->|<\/([a-zA-Z][\w:-]*)\s*>|<([a-zA-Z][\w:-]*)((?:\s+[^\s=>/]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>"']+))?)*)\s*(\/?)>/g;
  const attrRe = /([^\s=>/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>"']+)))?/g;
  let last = 0;
  let m: RegExpExecArray | null;
  const text = (s: string) => {
    if (s) stack[stack.length - 1].kids.push({ t: 3, v: decode(s) });
  };
  while ((m = tagRe.exec(src))) {
    text(src.slice(last, m.index));
    last = tagRe.lastIndex;
    if (m[0].startsWith('<!--')) continue;
    if (m[1]) {
      const name = m[1];
      for (let i = stack.length - 1; i > 0; i--)
        if (stack[i].tag === name) {
          stack.length = i;
          break;
        }
      continue;
    }
    const el: El = { t: 1, tag: m[2], attrs: [], kids: [] };
    let a: RegExpExecArray | null;
    attrRe.lastIndex = 0;
    while ((a = attrRe.exec(m[3] || ''))) el.attrs.push([a[1], decode(a[2] ?? a[3] ?? a[4] ?? '')]);
    stack[stack.length - 1].kids.push(el);
    if (el.tag === 'style' || el.tag === 'script') {
      const end = src.indexOf('</' + el.tag, last);
      el.kids.push({ t: 3, v: src.slice(last, end) });
      last = end;
      tagRe.lastIndex = end;
      continue;
    }
    if (!VOID.has(el.tag.toLowerCase()) && !m[4]) stack.push(el);
  }
  text(src.slice(last));
  return trim(root.kids);
}
const trim = (kids: Node[]) => kids.filter((k, i) => !(k.t === 3 && !k.v.trim() && (i === 0 || i === kids.length - 1)));

const HOLE = /\{\{\s*([\w$.]+)\s*\}\}/g;
const ONE = /^\{\{\s*([\w$.]+)\s*\}\}$/;

function lookup(path: string, scope: Scope): unknown {
  const [head, ...rest] = path.split('.');
  let v: unknown;
  for (const s of scope)
    if (s && head in s) {
      v = s[head];
      break;
    }
  for (const k of rest) v = v == null ? undefined : (v as Record<string, unknown>)[k];
  return v;
}
/** A value made of exactly one hole keeps its type (a function, a list, a boolean); mixed text becomes a string. */
function value(raw: string, scope: Scope): unknown {
  const one = ONE.exec(raw);
  if (one) return lookup(one[1], scope);
  if (!raw.includes('{{')) return raw;
  return raw.replace(HOLE, (_m, p: string) => {
    const v = lookup(p, scope);
    return v == null || v === false ? '' : String(v);
  });
}

const registry: Record<string, ComponentType<any>> = {};
const camel = (s: string) => s.replace(/-([a-z])/g, (_m, c: string) => c.toUpperCase());
const BOOL = new Set([
  'disabled',
  'checked',
  'selected',
  'readonly',
  'required',
  'multiple',
  'hidden',
  'open',
  'autofocus'
]);

function renderNodes(nodes: Node[], scope: Scope): ComponentChildren[] {
  const out: ComponentChildren[] = [];
  for (const n of nodes) {
    if (n.t === 3) {
      out.push(value(n.v, scope) as string);
      continue;
    }
    const tag = n.tag;
    if (tag === 'sc-for') {
      const list = value(attr(n, 'list'), scope);
      const as = attr(n, 'as') || 'item';
      if (Array.isArray(list))
        list.forEach((item, i) => out.push(...renderNodes(n.kids, [{ [as]: item, [as + 'Index']: i }, ...scope])));
      continue;
    }
    if (tag === 'sc-if') {
      if (value(attr(n, 'value'), scope)) out.push(...renderNodes(n.kids, scope));
      continue;
    }
    if (tag === 'helmet') continue;
    if (tag === 'dc-import') {
      const C = registry[attr(n, 'name')];
      if (!C) {
        console.warn('dc-import: unknown component', attr(n, 'name'));
        continue;
      }
      const props: Record<string, unknown> = {};
      for (const [k, raw] of n.attrs) if (k !== 'name' && !k.startsWith('hint-')) props[camel(k)] = value(raw, scope);
      out.push(h(C, props));
      continue;
    }
    out.push(element(n, scope));
  }
  return out;
}
const attr = (n: El, k: string) => (n.attrs.find(a => a[0] === k) || ['', ''])[1];

function element(n: El, scope: Scope): VNode<any> {
  const props: Record<string, unknown> = {};
  const lower = n.tag.toLowerCase();
  const type = attr(n, 'type').toLowerCase();
  const textField =
    (lower === 'input' && !['checkbox', 'radio', 'file', 'submit', 'button'].includes(type)) || lower === 'textarea';
  for (const [k, raw] of n.attrs) {
    if (k.startsWith('hint-')) continue;
    let v = value(raw, scope);
    let key = k;
    if (k === 'onChange' && textField) key = 'onInput';
    if (BOOL.has(k.toLowerCase())) v = raw === '' ? true : v === 'false' ? false : !!v;
    else if (k.startsWith('aria-') && typeof v === 'boolean') v = String(v);
    else if (k === 'value' && v != null && typeof v !== 'string') v = String(v);
    else if ((k === 'draggable' || k === 'spellcheck') && (v === 'false' || v === 'true')) v = v === 'true';
    if (k.startsWith('on') && typeof v !== 'function') continue;
    props[key] = v;
  }
  if (lower === 'style' || lower === 'script')
    return h(n.tag, props, n.kids.map(k => (k as Txt).v).join('')) as VNode<any>;
  return h(n.tag, props, ...renderNodes(n.kids, scope)) as VNode<any>;
}

/** Base class for imported logic: Preact state, props and lifecycle, plus rendering of the template. */
export class DCLogic<P = any, S = any> extends Component<P, S> {
  declare __tpl: Node[];
  renderVals(): Record<string, unknown> {
    return {};
  }
  render() {
    const kids = renderNodes(this.__tpl, [this.renderVals()]);
    return kids.length === 1 ? (kids[0] as VNode) : h('div', { style: 'display:contents' }, ...kids);
  }
}

/** Registers an imported component under its artboard name, so `<dc-import name>` can find it. */
export function define<T extends typeof DCLogic>(
  name: string,
  tpl: string,
  Cls: T,
  defaults: Record<string, unknown> = {}
): T {
  (Cls.prototype as DCLogic).__tpl = parse(tpl);
  (Cls as unknown as { defaultProps: Record<string, unknown> }).defaultProps = defaults;
  (Cls as unknown as { displayName: string }).displayName = name;
  registry[name] = Cls as unknown as ComponentType<any>;
  return Cls;
}
