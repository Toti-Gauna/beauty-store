/* Catalog snapshot. Names, prices, compare-at prices, review counts and shade names are as listed on
   facelove-cosmetics.com on 4 Dec 2026. Product visuals are 3D renders made for this concept. */
window.FL = (function(){
var P = [
  {id:'everlove', name:'Everlove Mascara', sub:'For mature lashes', cat:'Eyes', type:'mascara', price:29, was:60, reviews:559, badge:'No. 1 for mature lashes',
   concern:['Lashes'], shades:[['Intense Black','#18141a'],['Balm Brown','#5a3a2c'],['Royal Blue','#24357a']],
   copy:'A lightweight mascara made for thinner, mature lashes. Coats the small corner lashes without making them stiff.',
   how:['Wiggle the wand at the root of the lashes.','Sweep up and out in one coat.','Add a second coat on the outer corners.']},
  {id:'foundation-stick', name:'Changing Foundation Stick', sub:'The stick that makes mature skin glow again', cat:'Face', type:'stick', price:39, was:59, reviews:4624, badge:'New',
   concern:['Glow','Fine lines'], shades:[['Fair / Light','#ecd0bd'],['Natural / Medium','#d2a184'],['Bronze / Caramel','#9a6646']],
   copy:'A creamy foundation stick that melts into mature skin for a fresh, lit-from-within finish.',
   how:['Swipe directly onto the cheeks, forehead and chin.','Blend outward with fingertips or a brush.','Build a second layer where you want more coverage.']},
  {id:'ironboost', name:'IronBoost+', sub:'Eyelash serum', cat:'Eyes', type:'serum', price:25, was:35, reviews:253,
   concern:['Lashes'], shades:[['Clear','#d9cfe6']],
   copy:'A nightly lash serum to care for thinner, fragile lashes.',
   how:['Apply on clean, dry skin at night.','Draw one thin line at the base of the upper lashes.','Use daily for best results.']},
  {id:'shine-define', name:'Shine & Define', sub:'Eye shadow stick', cat:'Eyes', type:'shadow', price:19, reviews:142,
   concern:['Definition'], shades:[['Mocha','#7a5848'],['Champagne','#e5c9a6'],['Dusty Rose','#c48e93'],['Smokey','#4f4652'],['Bronzed Elegance','#a5703f']],
   copy:'A creamy shadow stick that glides on without tugging delicate lids.',
   how:['Swipe across the lid.','Blend the edge with a fingertip.','Layer a deeper shade along the lash line.']},
  {id:'browgenius', name:'BrowGenius', sub:'Eyebrow pencil', cat:'Eyes', type:'pencil', price:22, reviews:null,
   concern:['Definition'], shades:[['Blonde','#c7a47a'],['Light Brown','#8c6649'],['Dark Brown','#4e3427'],['Ash Gray','#7c7a7e'],['Jet Black','#1c1a1d']],
   copy:'A precise brow pencil to fill sparse areas with natural, hair-like strokes.',
   how:['Outline the lower edge of the brow.','Fill sparse areas with short strokes.','Brush through to soften.']},
  {id:'color-foundation', name:'Color Changing Foundation', sub:'Liquid foundation', cat:'Face', type:'bottle', price:40, reviews:null,
   concern:['Glow'], shades:[['One shade','#d8ab8f']],
   copy:'A liquid foundation designed to blend into your skin tone.',
   how:['Shake well.','Apply a few drops to the center of the face.','Blend outward evenly.']},
  {id:'dream-primer', name:'Dream Skin Primer', sub:'Smoothing primer', cat:'Face', type:'tube', price:30, reviews:null,
   concern:['Fine lines','Glow'], shades:[['Universal','#f1dfe6']],
   copy:'A primer that preps skin so makeup goes on smoother and lasts longer.',
   how:['Apply after moisturizer.','Smooth a thin layer over the face.','Wait a minute before foundation.']},
  {id:'daily-trio', name:'Daily Routine Trio', sub:'Bundle', cat:'Bundles', type:'bundle', price:55, was:79, reviews:null,
   concern:['Routine'], shades:[['Mocha','#7a5848'],['Champagne','#e5c9a6'],['Dusty Rose','#c48e93'],['Smokey','#4f4652'],['Bronzed Elegance','#a5703f']],
   copy:'Three everyday essentials in one bundle.',
   how:['Choose your shade.','Follow the steps of each product.','Save compared to buying separately.']},
  {id:'back-to-basics', name:'Back to Basics', sub:'Bundle', cat:'Bundles', type:'bundle', price:75, was:100, reviews:null,
   concern:['Routine'], shades:[['Intense Black','#18141a'],['Balm Brown','#5a3a2c'],['Royal Blue','#24357a']],
   copy:'The core routine in a single bundle.',
   how:['Choose your mascara shade.','Use each product as directed.','Save compared to buying separately.']},
  {id:'autumn-edit', name:'Autumn Edit', sub:'Bundle', cat:'Bundles', type:'bundle', price:78, was:120, reviews:null,
   concern:['Routine'], shades:[['Intense Black','#18141a'],['Balm Brown','#5a3a2c'],['Royal Blue','#24357a']],
   copy:'A seasonal edit of favorites.',
   how:['Choose your mascara shade.','Use each product as directed.','Save compared to buying separately.']}
];
var byId={};P.forEach(function(p){byId[p.id]=p});

/* --- product renders (3D studio renders made for this concept, not Facelove photography) --- */
var AV={everlove:{front:[0],alt:[0,1,2]},'foundation-stick':{front:[0,1,2],alt:[0]},'shine-define':{front:[0,1,2,3,4],alt:[0]},browgenius:{front:[0,1,2,3,4],alt:[0]}};
function img(p,i,view){view=view||'front';var a=AV[p.id],ok=a?a[view].indexOf(i)>-1:i===0;return 'assets/img/'+p.id+'_'+(ok?i:0)+'_'+view+'.webp'}
function svg(p,shade,opt){opt=opt||{};var i=0;if(shade){p.shades.forEach(function(s,k){if(s[1]===shade||s[0]===shade)i=k})}
  var view=opt.view||(p.id==='everlove'&&i>0?'alt':'front');
  return '<img class="pv" src="'+img(p,i,view)+'" alt="'+p.name+(p.shades.length>1?' in '+p.shades[i][0]:'')+'" loading="lazy" decoding="async" draggable="false">'}
function money(n){return '$'+n.toFixed(2)}
function save(p){return p.was?Math.round((1-p.price/p.was)*100):0}
return {P:P,byId:byId,svg:svg,img:img,money:money,save:save};
})();
