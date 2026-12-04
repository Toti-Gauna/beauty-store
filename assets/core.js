/* Facelove concept — shared shell: loader, header, cart, quick view, checkout, transitions */
(function(){
var D=document,W=window,FL=W.FL,page=D.body.dataset.page||'home';
var reduce=W.matchMedia('(prefers-reduced-motion: reduce)').matches;
var store={get:function(k,d){try{var v=localStorage.getItem('fl_'+k);return v?JSON.parse(v):d}catch(e){return d}},set:function(k,v){try{localStorage.setItem('fl_'+k,JSON.stringify(v))}catch(e){}}};
var ss={get:function(k){try{return sessionStorage.getItem(k)}catch(e){return null}},set:function(k,v){try{sessionStorage.setItem(k,v)}catch(e){}},del:function(k){try{sessionStorage.removeItem(k)}catch(e){}}};
var I={
 bag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
 heart:'<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>',
 heartS:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>',
 x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6L6 18"/></svg>',
 menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 9h16M4 15h10"/></svg>',
 truck:'<svg viewBox="0 0 24 24"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/></svg>',
 home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 11l8-6 8 6v9H4z"/></svg>',
 grid:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/></svg>',
 pulse:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 12h4l2-5 4 10 2-5h6"/></svg>',
 check:'<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7"/></svg>'
};
FL.I=I;FL.store=store;

/* ---------- shell ---------- */
var navs=[['index.html','Home','home'],['shop.html','Shop','shop'],['index.html#lab','Shade lab','lab'],['ops.html','Ops hub','ops']];
var hdr=D.createElement('header');hdr.className='hdr';
hdr.innerHTML='<a href="index.html" class="logo" data-link aria-label="facelove home">face<i>love</i><b></b></a>'+
 '<nav class="nav"><span class="ind"></span>'+navs.map(function(n){return '<a href="'+n[0]+'" data-link data-k="'+n[2]+'"'+(n[2]===page?' class="on"':'')+'>'+n[1]+'</a>'}).join('')+'</nav>'+
 '<div class="hact"><button class="ibtn hide-m" data-favs aria-label="Favorites">'+I.heartS+'<span class="badge" id="favN">0</span></button>'+
 '<button class="ibtn cartbtn hide-m" data-cart aria-label="Open bag">'+I.bag+'<span>Bag</span><span class="badge" id="cartN">0</span></button>'+
 '<button class="ibtn burger" aria-label="Menu">'+I.menu+'</button></div><div class="hprog"><i></i></div>';
D.body.prepend(hdr);
var menu=D.createElement('div');menu.className='menu';
menu.innerHTML=navs.map(function(n,i){return '<a href="'+n[0]+'" data-link><small>0'+(i+1)+'</small>'+n[1]+'</a>'}).join('')+'<div class="mfoot">Free shipping on every order · support@facelove-cosmetics.com</div>';
D.body.appendChild(menu);
var bnav=D.createElement('nav');bnav.className='bnav';
bnav.innerHTML='<a href="index.html" data-link class="'+(page==='home'?'on':'')+'">'+I.home+'Home</a><a href="shop.html" data-link class="'+(page==='shop'?'on':'')+'">'+I.grid+'Shop</a>'+
 '<button data-favs>'+I.heartS+'Saved<span class="badge" id="favN2">0</span></button><button data-cart>'+I.bag+'Bag<span class="badge" id="cartN2">0</span></button><a href="ops.html" data-link class="'+(page==='ops'?'on':'')+'">'+I.pulse+'Ops</a>';
D.body.appendChild(bnav);
var concept=D.createElement('div');concept.className='concept';
concept.innerHTML='<b>●</b> Unofficial concept by Ignacio Gauna<span class="lg"> · not affiliated with Facelove</span><button aria-label="Hide">✕</button>';
D.body.appendChild(concept);
concept.querySelector('button').onclick=function(){concept.classList.add('off')};

var ui=D.createElement('div');
ui.innerHTML='<div class="scrim"></div>'+
 '<aside class="drawer" aria-label="Bag"><div class="dh"><h3>Your bag</h3><button class="x" data-close>'+I.x+'</button></div>'+
 '<div class="ship">'+I.truck+'<span><b>Free shipping</b> on every order, as listed on facelove-cosmetics.com</span></div>'+
 '<div class="dbody" id="cartBody"></div><div class="df" id="cartFoot"></div></aside>'+
 '<div class="modal" id="qvModal" role="dialog" aria-label="Quick view"><button class="x" data-close>'+I.x+'</button><div class="qv-vis"><div class="main"></div><div class="qv-thumbs"></div></div><div class="qv-info"></div></div>'+
 '<div class="toasts"></div><canvas id="confetti"></canvas><div class="pt">'+'<i></i>'.repeat(6)+'</div><div class="cur"><span>View</span></div>'+
 '<section class="co" aria-label="Checkout"></section>';
while(ui.firstChild)D.body.appendChild(ui.firstChild);
var scrim=D.querySelector('.scrim'),drawer=D.querySelector('.drawer'),modal=D.getElementById('qvModal'),co=D.querySelector('.co');

/* ---------- lenis + gsap ---------- */
var lenis=null;
if(W.Lenis&&!reduce){lenis=new Lenis({lerp:.1,smoothWheel:true});
 function raf(t){lenis.raf(t);requestAnimationFrame(raf)}requestAnimationFrame(raf);
 if(W.ScrollTrigger)lenis.on('scroll',ScrollTrigger.update);}
if(W.gsap&&W.ScrollTrigger)gsap.registerPlugin(ScrollTrigger);
function lock(on){D.body.classList.toggle('locked',on);if(lenis)on?lenis.stop():lenis.start()}

/* ---------- header behaviour ---------- */
var ind=hdr.querySelector('.ind'),prog=hdr.querySelector('.hprog i');
function moveInd(a){if(!a){ind.style.opacity=0;return}ind.style.left=a.offsetLeft+'px';ind.style.width=a.offsetWidth+'px';ind.style.opacity=1}
var cur=hdr.querySelector('.nav a.on');
hdr.querySelectorAll('.nav a').forEach(function(a){a.addEventListener('mouseenter',function(){moveInd(a)})});
hdr.querySelector('.nav').addEventListener('mouseleave',function(){moveInd(cur)});
setTimeout(function(){moveInd(cur)},60);W.addEventListener('resize',function(){moveInd(cur)});
var lastY=0;
var annEl=D.querySelector('.ann');
function onScroll(){var y=W.scrollY;if(annEl)hdr.style.setProperty('--annH',Math.max(0,annEl.offsetHeight-y)+'px');var h=D.documentElement.scrollHeight-innerHeight;prog.style.transform='scaleX('+(h>0?y/h:0)+')';
 var dark=false;D.querySelectorAll('[data-dark]').forEach(function(s){var r=s.getBoundingClientRect();if(r.top<50&&r.bottom>50)dark=true});
 if(page!=='ops')hdr.classList.toggle('dark',dark);lastY=y}
W.addEventListener('scroll',onScroll,{passive:true});onScroll();
var burger=hdr.querySelector('.burger');
burger.onclick=function(){var o=!menu.classList.contains('open');menu.classList.toggle('open',o);burger.innerHTML=o?I.x:I.menu;lock(o);hdr.classList.toggle('dark',o)};

/* cursor */
var cu=D.querySelector('.cur');
if(W.matchMedia('(hover:hover)').matches){var cx=0,cy=0,tx=0,ty=0;
 W.addEventListener('mousemove',function(e){tx=e.clientX;ty=e.clientY});
 (function loop(){cx+=(tx-cx)*.2;cy+=(ty-cy)*.2;cu.style.transform='translate('+cx+'px,'+cy+'px) translate(-50%,-50%)';requestAnimationFrame(loop)})();
 D.addEventListener('mouseover',function(e){var v=e.target.closest('[data-cur]');cu.classList.toggle('big',!!v);if(v)cu.querySelector('span').textContent=v.dataset.cur||'View'});
}

/* ---------- page transitions ---------- */
var pt=D.querySelectorAll('.pt i');
function leave(href){ss.set('flNav','1');
 if(!W.gsap){location.href=href;return}
 gsap.to(pt,{scaleY:1,transformOrigin:'bottom',duration:.6,stagger:.05,ease:'power3.inOut',onComplete:function(){location.href=href}})}
D.addEventListener('click',function(e){var a=e.target.closest('a[data-link]');if(!a)return;var href=a.getAttribute('href');
 if(menu.classList.contains('open')){menu.classList.remove('open');lock(false);burger.innerHTML=I.menu}
 var u=new URL(href,location.href);
 if(u.pathname===location.pathname&&u.hash){e.preventDefault();var t=D.querySelector(u.hash);if(t){lenis?lenis.scrollTo(t,{offset:-80}):t.scrollIntoView({behavior:'smooth'})}return}
 if(u.pathname===location.pathname&&!u.hash){e.preventDefault();lenis?lenis.scrollTo(0):scrollTo({top:0,behavior:'smooth'});return}
 e.preventDefault();leave(href)});
W.addEventListener('pageshow',function(e){if(e.persisted&&W.gsap)gsap.set(pt,{scaleY:0})});

/* ---------- loader ---------- */
var starters=[];
function start(){D.body.classList.add('ready');starters.forEach(function(f){f()});starters=null;if(W.ScrollTrigger)ScrollTrigger.refresh();
 if(location.hash){var t=D.querySelector(location.hash);if(t)setTimeout(function(){lenis?lenis.scrollTo(t,{offset:-80,immediate:true}):t.scrollIntoView()},50)}}
FL.onStart=function(f){starters?starters.push(f):f()};
var internal=ss.get('flNav')==='1';ss.del('flNav');
if(internal||!W.gsap||reduce){
 if(W.gsap){gsap.set(pt,{scaleY:1,transformOrigin:'top'});gsap.to(pt,{scaleY:0,duration:.7,stagger:.05,ease:'power3.inOut',delay:.05})}
 requestAnimationFrame(start);
}else runLoader();

function runLoader(){
 lock(true);W.scrollTo(0,0);
 var L=D.createElement('div');L.className='loader';
 L.innerHTML='<canvas></canvas><div class="lmark">'+'face'.split('').map(function(c){return '<span class="ch">'+c+'</span>'}).join('')+
  '<span class="lo">'+'love'.split('').map(function(c){return '<span class="ch">'+c+'</span>'}).join('')+'</span><span class="ldot"></span></div><div class="ltag">Love your face — at every age</div>';
 var P=D.createElement('div');P.className='lpanels';P.innerHTML='<i></i>'.repeat(7);
 D.body.appendChild(P);D.body.appendChild(L);
 var cv=L.querySelector('canvas'),cx=cv.getContext('2d'),dpr=Math.min(2,devicePixelRatio||1),w,h;
 function rs(){w=innerWidth;h=innerHeight;cv.width=w*dpr;cv.height=h*dpr;cx.setTransform(dpr,0,0,dpr,0,0)}rs();
 /* particles: drift → form a lash fan → collapse into the dot */
 var N=Math.min(520,Math.round(w*h/2600)),pts=[],cols=['#cdb4ee','#e7b7c4','#b88aa7','#f8f3f1','#efe6ee'];
 var R=Math.min(w,h)*.34;
 for(var i=0;i<N;i++){var a=Math.PI*(1.08+ .84*(i%40)/39),len=R*(.55+.45*Math.sin(Math.PI*(i%40)/39)),k=Math.floor(i/40)/Math.ceil(N/40);
  pts.push({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.6,vy:(Math.random()-.5)*.6,r:Math.random()*1.8+.6,c:cols[i%5],
   fx:w/2+Math.cos(a)*len*(.35+.65*k),fy:h*.52+Math.sin(a)*len*(.35+.65*k)-R*.12,ph:Math.random()*6.28})}
 var st={form:0,fall:0,dotX:w/2,dotY:h/2,alpha:1},t0=performance.now();
 function draw(t){if(!L.parentNode)return;var tt=(t-t0)/1000;cx.clearRect(0,0,w,h);
  /* lid curve */
  if(st.form>.05){cx.globalAlpha=st.form*.5*st.alpha;cx.strokeStyle='#cdb4ee';cx.lineWidth=1.2;cx.beginPath();
   cx.moveTo(w/2-R*.95,h*.52-R*.12);cx.quadraticCurveTo(w/2,h*.52+R*.55-R*.12,w/2+R*.95,h*.52-R*.12);cx.stroke()}
  for(var i=0;i<N;i++){var p=pts[i];p.x+=p.vx+Math.sin(tt+p.ph)*.25;p.y+=p.vy+Math.cos(tt*.8+p.ph)*.25;
   var x=p.x+(p.fx-p.x)*st.form,y=p.y+(p.fy-p.y)*st.form;x+=(st.dotX-x)*st.fall;y+=(st.dotY-y)*st.fall;
   cx.globalAlpha=(.35+.65*st.form)*st.alpha;cx.fillStyle=p.c;cx.beginPath();cx.arc(x,y,p.r*(1-st.fall*.6),0,6.283);cx.fill();
   if(st.form>.3&&i%40<39&&i%3===0){var q=pts[i+1];if(q){var qx=q.x+(q.fx-q.x)*st.form,qy=q.y+(q.fy-q.y)*st.form;qx+=(st.dotX-qx)*st.fall;qy+=(st.dotY-qy)*st.fall;
    cx.globalAlpha=.12*st.form*st.alpha*(1-st.fall);cx.strokeStyle=p.c;cx.lineWidth=.6;cx.beginPath();cx.moveTo(x,y);cx.lineTo(qx,qy);cx.stroke()}}}
  cx.globalAlpha=1;requestAnimationFrame(draw)}
 requestAnimationFrame(draw);
 var chs=L.querySelectorAll('.ch'),dot=L.querySelector('.ldot'),tag=L.querySelector('.ltag');
 gsap.set(chs,{yPercent:110,opacity:0,filter:'blur(10px)'});
 var tl=gsap.timeline();
 tl.to(st,{form:1,duration:1.3,ease:'power3.inOut'},.2)
  .add(function(){var r=dot.getBoundingClientRect();st.dotX=r.left+r.width/2;st.dotY=r.top+r.height/2},1.4)
  .to(st,{fall:1,duration:.9,ease:'power4.in'},1.45)
  .to(chs,{yPercent:0,opacity:1,filter:'blur(0px)',duration:1,stagger:.05,ease:'expo.out'},1.75)
  .to(dot,{scale:1,duration:.5,ease:'back.out(3)'},2.25)
  .to(tag,{opacity:1,y:-6,duration:.6},2.3)
  .to(st,{alpha:0,duration:.4},2.4)
  .to(chs,{yPercent:-110,opacity:0,duration:.6,stagger:.025,ease:'expo.in'},3.2)
  .to(tag,{opacity:0,duration:.3},3.2)
  .add(function(){var r=dot.getBoundingClientRect(),cxp=r.left+r.width/2,cyp=r.top+r.height/2,sc=Math.hypot(Math.max(cxp,w-cxp),Math.max(cyp,h-cyp))*2/r.width+2;
    gsap.to(dot,{scale:sc,duration:.9,ease:'power3.in'});},3.4)
  .add(function(){gsap.set(P.children,{scaleY:1});L.remove();lock(false);start();
    gsap.to(P.children,{scaleY:0,transformOrigin:'top',duration:.9,stagger:.06,ease:'power3.inOut',onComplete:function(){P.remove()}})},4.25);
 W.addEventListener('resize',rs);
}

/* ---------- state ---------- */
var cart=store.get('cart',[]),favs=store.get('favs',[]),coupon=store.get('coupon',null),cmp=[];
function sub(){return cart.reduce(function(s,l){var p=FL.byId[l.id];return s+(p?p.price*l.q:0)},0)}
function count(){return cart.reduce(function(s,l){return s+l.q},0)}
function badge(el,n){if(!el)return;el.textContent=n;el.classList.toggle('on',n>0);el.classList.remove('bump');void el.offsetWidth;if(n>0)el.classList.add('bump')}
function syncBadges(){var c=count();badge(D.getElementById('cartN'),c);badge(D.getElementById('cartN2'),c);badge(D.getElementById('favN'),favs.length);badge(D.getElementById('favN2'),favs.length)}
FL.add=function(id,shade,q,silent){var p=FL.byId[id];shade=shade||p.shades[0][0];q=q||1;
 var l=cart.find(function(l){return l.id===id&&l.s===shade});l?l.q+=q:cart.push({id:id,s:shade,q:q});store.set('cart',cart);renderCart();syncBadges();
 if(!silent)toast(p,shade,'Added to bag')};
FL.toggleFav=function(id,btn){var i=favs.indexOf(id);i>-1?favs.splice(i,1):favs.push(id);store.set('favs',favs);syncBadges();
 D.querySelectorAll('.fav[data-id="'+id+'"]').forEach(function(b){b.classList.toggle('on',i<0)});
 if(i<0)toast(FL.byId[id],null,'Saved to favorites')};
FL.isFav=function(id){return favs.indexOf(id)>-1};
function shadeHex(p,s){var f=p.shades.find(function(x){return x[0]===s});return f?f[1]:p.shades[0][1]}

/* toast */
var toasts=D.querySelector('.toasts');
function toast(p,shade,msg){var t=D.createElement('div');t.className='toast';
 t.innerHTML=(p?'<div class="th">'+FL.svg(p,shade?shadeHex(p,shade):null)+'</div>':'')+'<div><b>'+msg+'</b><small>'+(p?p.name+(shade&&p.shades.length>1?' · '+shade:''):'')+'</small></div>';
 toasts.appendChild(t);setTimeout(function(){t.classList.add('out');setTimeout(function(){t.remove()},500)},2600)}
FL.toast=toast;

/* overlay manager */
var openEl=null;
function open(el){close(true);openEl=el;el.classList.add('on');scrim.classList.add('on');lock(true)}
function close(keep){if(openEl){openEl.classList.remove('on');openEl=null}if(keep!==true){scrim.classList.remove('on');lock(false)}}
scrim.onclick=close;D.addEventListener('keydown',function(e){if(e.key==='Escape'){if(co.classList.contains('on'))closeCo();else close()}});
D.querySelectorAll('[data-close]').forEach(function(b){b.onclick=close});
D.addEventListener('click',function(e){
 if(e.target.closest('[data-cart]')){e.preventDefault();renderCart();open(drawer)}
 if(e.target.closest('[data-favs]')){e.preventDefault();if(page==='shop'&&FL.showFavs){FL.showFavs()}else{ss.set('flNav','1');leave('shop.html#favs')}}
 var f=e.target.closest('.fav');if(f){e.preventDefault();FL.toggleFav(f.dataset.id);return}
 var a=e.target.closest('[data-add]');if(a){e.preventDefault();FL.add(a.dataset.add,a.dataset.shade);fly(a);return}
 var q=e.target.closest('[data-qv]');if(q){e.preventDefault();FL.quick(q.dataset.qv)}
});
function fly(src){var tgt=innerWidth>900?D.querySelector('.cartbtn'):D.querySelector('.bnav [data-cart]');if(!tgt||!W.gsap)return;
 var a=src.getBoundingClientRect(),b=tgt.getBoundingClientRect(),d=D.createElement('i');
 d.style.cssText='position:fixed;z-index:400;width:16px;height:16px;border-radius:50%;background:var(--plum);left:'+(a.left+a.width/2)+'px;top:'+(a.top+a.height/2)+'px;pointer-events:none';
 D.body.appendChild(d);gsap.to(d,{x:b.left+b.width/2-a.left-a.width/2,duration:.7,ease:'power2.inOut'});
 gsap.to(d,{y:b.top+b.height/2-a.top-a.height/2,duration:.7,ease:'back.in(1.6)',onComplete:function(){d.remove()}})}

/* ---------- card renderer ---------- */
FL.stars=function(){return '<span class="stars">★★★★★</span>'};
FL.card=function(p,opt){opt=opt||{};var s=FL.save(p);
 return '<article class="card'+(opt.feat?' feat':'')+'" data-id="'+p.id+'">'+
  '<div class="vis" data-qv="'+p.id+'" data-cur="Quick view">'+FL.svg(p)+FL.svg(p,null,{view:'alt'}).replace('class="pv"','class="pv alt"')+
  '<div class="tl">'+(p.badge?'<span class="tg">'+p.badge+'</span>':'')+(s?'<span class="tg save">Save '+s+'%</span>':'')+'</div>'+
  '<button class="fav'+(FL.isFav(p.id)?' on':'')+'" data-id="'+p.id+'" aria-label="Save '+p.name+'">'+I.heart+'</button>'+
  (opt.cmp?'<button class="cmpck" data-cmp="'+p.id+'">+ Compare</button>':'')+
  '<div class="qa"><button class="btn sm block" data-add="'+p.id+'">Add to bag · '+FL.money(p.price)+'</button></div></div>'+
  '<div class="info"><div class="nm">'+p.name+'</div><div class="sb">'+p.sub+'</div>'+
  (p.reviews?'<div class="rv">'+FL.stars()+' '+p.reviews.toLocaleString('en-US')+' reviews</div>':'')+
  '<div class="row"><div class="price">'+FL.money(p.price)+(p.was?'<s>'+FL.money(p.was)+'</s>':'')+'</div>'+
  (p.shades.length>1?'<div class="sws">'+p.shades.slice(0,4).map(function(s){return '<i class="sw" style="background:'+s[1]+'" title="'+s[0]+'"></i>'}).join('')+'</div>':'')+
  '</div></div></article>'};

/* ---------- quick view ---------- */
FL.quick=function(id){var p=FL.byId[id],shade=p.shades[0][0],q=1,ang=0;
 var main=modal.querySelector('.main'),th=modal.querySelector('.qv-thumbs'),info=modal.querySelector('.qv-info');
 function vw(){return ang===1?'alt':(p.id==='everlove'&&shade!==p.shades[0][0]?'alt':'front')}
 function paint(){main.innerHTML=FL.svg(p,shadeHex(p,shade),{view:vw()});
  th.innerHTML=['front','alt'].map(function(v,i){return '<button class="'+(i===ang?'on':'')+'" data-a="'+i+'">'+FL.svg(p,shadeHex(p,shade),{view:v})+'</button>'}).join('');
  th.querySelectorAll('button').forEach(function(b){b.onclick=function(){ang=+b.dataset.a;paint();if(W.gsap)gsap.from(main.firstChild,{opacity:0,scale:.94,duration:.6,ease:'expo.out'})}})}
 var s=FL.save(p);
 info.innerHTML='<span class="eyebrow">'+p.cat+(p.badge?' · '+p.badge:'')+'</span><h3>'+p.name+'</h3><div class="sb" style="color:var(--mute)">'+p.sub+'</div>'+
  (p.reviews?'<div class="rv">'+FL.stars()+' <a href="https://facelove-cosmetics.com" target="_blank" rel="noopener" style="text-decoration:underline">'+p.reviews.toLocaleString('en-US')+' reviews on facelove-cosmetics.com</a></div>':'')+
  '<div class="p">'+FL.money(p.price)+(p.was?'<s>'+FL.money(p.was)+'</s><span class="tg save" style="font-size:12px">Save '+s+'%</span>':'')+'</div>'+
  '<p style="margin:0;color:var(--mute)">'+p.copy+'</p>'+
  (p.shades.length>1?'<div class="picker"><span class="lab2">Shade · <b>'+shade+'</b></span><div class="ss">'+p.shades.map(function(x,i){return '<button class="sw'+(i?'':' on')+'" style="background:'+x[1]+'" data-s="'+x[0]+'" aria-label="'+x[0]+'"></button>'}).join('')+'</div></div>':'')+
  '<div class="act"><div class="stp"><button data-q="-1" aria-label="Less">−</button><span>1</span><button data-q="1" aria-label="More">+</button></div><button class="btn" style="flex:1" id="qvAdd">Add to bag <span class="arr">→</span></button>'+
  '<button class="fav'+(FL.isFav(p.id)?' on':'')+'" data-id="'+p.id+'" style="position:static;border:1px solid var(--line);width:54px;height:54px">'+I.heart+'</button></div>'+
  '<details class="acc" open><summary>How to use</summary><ol>'+p.how.map(function(h){return '<li>'+h+'</li>'}).join('')+'</ol></details>'+
  '<details class="acc"><summary>Shipping</summary><ol style="list-style:none;padding:0"><li>Free shipping on every order.</li><li>Track your order on facelove-cosmetics.com.</li></ol></details>';
 info.querySelectorAll('.ss .sw').forEach(function(b){b.onclick=function(){shade=b.dataset.s;info.querySelectorAll('.ss .sw').forEach(function(x){x.classList.toggle('on',x===b)});info.querySelector('.lab2 b').textContent=shade;paint()}});
 info.querySelectorAll('[data-q]').forEach(function(b){b.onclick=function(){q=Math.max(1,Math.min(9,q+ +b.dataset.q));info.querySelector('.stp span').textContent=q}});
 info.querySelector('#qvAdd').onclick=function(e){FL.add(p.id,shade,q);fly(e.currentTarget);close()};
 paint();open(modal);
 if(W.gsap)gsap.from(main.firstChild,{y:40,rotate:-10,opacity:0,duration:.9,ease:'expo.out'})};

/* ---------- cart ---------- */
function renderCart(){var b=D.getElementById('cartBody'),f=D.getElementById('cartFoot');
 if(!cart.length){b.innerHTML='<div class="empty"><div class="serif">Your bag is empty</div><p>Start with the mascara 100,000+ women already love.</p><a class="btn" href="shop.html" data-link>Shop all <span class="arr">→</span></a></div>';f.innerHTML='';return}
 b.innerHTML=cart.map(function(l,i){var p=FL.byId[l.id];return '<div class="li"><div class="th">'+FL.svg(p,shadeHex(p,l.s))+'</div><div><b>'+p.name+'</b>'+
  (p.shades.length>1?'<small><i style="background:'+shadeHex(p,l.s)+'"></i>'+l.s+'</small>':'<small>'+p.sub+'</small>')+
  '<div style="display:flex;gap:12px;align-items:center;margin-top:8px"><div class="stp"><button data-i="'+i+'" data-d="-1">−</button><span>'+l.q+'</span><button data-i="'+i+'" data-d="1">+</button></div><button class="rm" data-rm="'+i+'">Remove</button></div></div>'+
  '<div class="price">'+FL.money(p.price*l.q)+'</div></div>'}).join('');
 var inCart=cart.map(function(l){return l.id}),ups=FL.P.filter(function(p){return inCart.indexOf(p.id)<0&&p.cat!=='Bundles'}).slice(0,4);
 if(ups.length)b.innerHTML+='<div class="upsell"><span class="mono">Pairs well with</span><div class="ups">'+ups.map(function(p){return '<div class="u"><div class="vis">'+FL.svg(p)+'</div><span>'+p.name+'</span><button data-add="'+p.id+'">+ Add · '+FL.money(p.price)+'</button></div>'}).join('')+'</div></div>';
 var s=sub(),disc=coupon?Math.round(s*.1*100)/100:0;
 f.innerHTML=(coupon?'<div class="ticket">✦ <span><b>'+coupon+'</b> applied · 10% off <small style="color:var(--mute)">(concept coupon, not a real Facelove code)</small></span><button style="margin-left:auto;font-size:12px;text-decoration:underline" id="rmC">Remove</button></div>':
  '<form class="coupon" id="cForm"><input placeholder="Try code CONCEPT10" aria-label="Coupon code"><button class="btn ghost sm" type="submit">Apply</button></form>')+
  '<div class="tl"><span>Subtotal</span><span>'+FL.money(s)+'</span></div>'+(disc?'<div class="tl"><span>Concept discount</span><span>−'+FL.money(disc)+'</span></div>':'')+
  '<div class="tl"><span>Shipping</span><span>Free</span></div><div class="tl"><span><b>Total</b></span><b>'+FL.money(s-disc)+'</b></div>'+
  '<button class="btn block" id="toCo">Checkout <span class="arr">→</span></button>';
 b.querySelectorAll('[data-d]').forEach(function(x){x.onclick=function(){var l=cart[+x.dataset.i];l.q+= +x.dataset.d;if(l.q<1)cart.splice(+x.dataset.i,1);store.set('cart',cart);renderCart();syncBadges()}});
 b.querySelectorAll('[data-rm]').forEach(function(x){x.onclick=function(){cart.splice(+x.dataset.rm,1);store.set('cart',cart);renderCart();syncBadges()}});
 var cf=D.getElementById('cForm');if(cf)cf.onsubmit=function(e){e.preventDefault();var v=cf.querySelector('input').value.trim().toUpperCase();
  if(v==='CONCEPT10'){coupon=v;store.set('coupon',v);renderCart();confetti(60)}else{cf.querySelector('input').value='';cf.querySelector('input').placeholder='Use CONCEPT10 in this demo'}};
 var rc=D.getElementById('rmC');if(rc)rc.onclick=function(){coupon=null;store.set('coupon',null);renderCart()};
 D.getElementById('toCo').onclick=openCo}
FL.renderCart=renderCart;

/* ---------- checkout (demo, no payment data collected) ---------- */
var coStep=0,ship='std',gift=false;
function openCo(){close();coStep=0;renderCo();co.classList.add('on');lock(true);co.scrollTop=0}
function closeCo(){co.classList.remove('on');lock(false)}
function renderCo(){var s=sub(),disc=coupon?Math.round(s*.1*100)/100:0,shipC=ship==='exp'?9.9:0;
 var names=['Contact','Delivery','Review','Done'];
 co.innerHTML='<div class="co-main"><div class="co-top"><a href="index.html" data-link class="logo" style="font-family:var(--serif);font-size:28px;font-weight:300;letter-spacing:-.04em">face<i style="color:var(--plum)">love</i></a><button class="x" id="coX">'+I.x+'</button></div>'+
 '<div class="steps">'+names.map(function(n,i){return (i?'<em></em>':'')+'<span class="'+(i===coStep?'on':i<coStep?'done':'')+'"><i>'+(i<coStep?'✓':i+1)+'</i>'+n+'</span>'}).join('')+'</div>'+
 '<div class="co-step'+(coStep===0?' on':'')+'"><h2>Who is it <span class="it" style="color:var(--plum)">for?</span></h2><p style="color:var(--mute);margin:0">Concept checkout. Nothing you type here leaves your browser.</p>'+
  '<div class="fld" id="fE"><label for="cE">Email</label><input id="cE" type="email" placeholder="you@email.com" autocomplete="off"><span class="e"></span></div>'+
  '<div class="two"><div class="fld"><label for="cN">First name</label><input id="cN" autocomplete="off"></div><div class="fld"><label for="cL">Last name</label><input id="cL" autocomplete="off"></div></div>'+
  '<label class="radio'+(gift?' on':'')+'" id="gR"><input type="checkbox" id="gC"'+(gift?' checked':'')+'> This is a gift <span class="r" style="font-weight:500;color:var(--mute)">Add a note</span></label>'+
  '<div class="giftbox'+(gift?' on':'')+'"><textarea placeholder="Write a little note…" maxlength="180"></textarea></div>'+
  '<button class="btn" id="n0">Continue to delivery <span class="arr">→</span></button></div>'+
 '<div class="co-step'+(coStep===1?' on':'')+'"><h2>Delivery</h2>'+
  '<div class="fld"><label for="cC">Country</label><select id="cC"><option>United States (USD)</option><option>United Kingdom (GBP)</option><option>Germany (EUR)</option><option>Australia (AUD)</option><option>Canada (CAD)</option><option>Denmark (DKK)</option><option>Sweden (SEK)</option><option>New Zealand (NZD)</option></select></div>'+
  '<label class="radio'+(ship==='std'?' on':'')+'"><input type="radio" name="sh" value="std"'+(ship==='std'?' checked':'')+'> <span><b>Standard</b><br><small style="color:var(--mute)">Free on every order</small></span><span class="r">Free</span></label>'+
  '<label class="radio'+(ship==='exp'?' on':'')+'"><input type="radio" name="sh" value="exp"'+(ship==='exp'?' checked':'')+'> <span><b>Express</b><br><small style="color:var(--mute)">Concept option, illustrative price</small></span><span class="r">$9.90</span></label>'+
  '<div style="display:flex;gap:10px"><button class="btn ghost" data-b>Back</button><button class="btn" id="n1" style="flex:1">Review order <span class="arr">→</span></button></div></div>'+
 '<div class="co-step'+(coStep===2?' on':'')+'"><h2>Review</h2>'+
  '<div class="demo-pay"><b>Payment is switched off in this concept</b>This demo never asks for card details. In production this step would hand off to Shopify Checkout.</div>'+
  '<div style="display:flex;gap:10px"><button class="btn ghost" data-b>Back</button><button class="btn" id="n2" style="flex:1">Place demo order <span class="arr">→</span></button></div></div>'+
 '<div class="co-step done-wrap'+(coStep===3?' on':'')+'"><div class="seal"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7"/></svg></div><h2>Thank you, <span class="it" style="color:var(--plum)">'+(D.getElementById('cN')&&D.getElementById('cN').value||'gorgeous')+'</span></h2>'+
  '<p style="color:var(--mute)">Demo order FL-'+(1000+Math.floor(Math.random()*9000))+' · nothing was charged</p>'+
  '<div class="track"><div class="on">Placed</div><div>Packed</div><div>Shipped</div><div>Delivered</div></div>'+
  '<button class="btn" id="coEnd">Keep browsing</button></div></div>'+
 '<aside class="co-side"><span class="mono" style="color:var(--mute)">Order summary</span>'+cart.map(function(l){var p=FL.byId[l.id];return '<div class="li"><div class="th">'+FL.svg(p,shadeHex(p,l.s))+'<em>'+l.q+'</em></div><div><b>'+p.name+'</b><small>'+(p.shades.length>1?l.s:p.sub)+'</small></div><div class="price">'+FL.money(p.price*l.q)+'</div></div>'}).join('')+
  '<div class="df" style="padding:10px 0;border:0"><div class="tl"><span>Subtotal</span><span>'+FL.money(s)+'</span></div>'+(disc?'<div class="tl"><span>Concept discount</span><span>−'+FL.money(disc)+'</span></div>':'')+
  '<div class="tl"><span>Shipping</span><span>'+(shipC?FL.money(shipC):'Free')+'</span></div><div class="tl" style="border-top:1px solid var(--line);padding-top:12px"><b>Total</b><b>'+FL.money(s-disc+shipC)+'</b></div></div></aside>';
 co.querySelector('#coX').onclick=closeCo;
 var g=co.querySelector('#gC');g.onchange=function(){gift=g.checked;co.querySelector('#gR').classList.toggle('on',gift);co.querySelector('.giftbox').classList.toggle('on',gift)};
 co.querySelector('#n0').onclick=function(){var e=co.querySelector('#cE'),ok=/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e.value);co.querySelector('#fE').classList.toggle('err',!ok);co.querySelector('#fE .e').textContent=ok?'':'Enter a valid email';if(ok){var n=co.querySelector('#cN').value;coStep=1;renderCo();co.dataset.n=n}};
 co.querySelectorAll('[name=sh]').forEach(function(r){r.onchange=function(){ship=r.value;renderCo()}});
 co.querySelectorAll('[data-b]').forEach(function(b){b.onclick=function(){coStep--;renderCo()}});
 var n1=co.querySelector('#n1');if(n1)n1.onclick=function(){coStep=2;renderCo()};
 var n2=co.querySelector('#n2');if(n2)n2.onclick=function(){coStep=3;renderCo();var t=co.querySelector('.done-wrap h2 .it');if(co.dataset.n)t.textContent=co.dataset.n;confetti(180);cart=[];coupon=null;store.set('cart',cart);store.set('coupon',null);syncBadges();
  setTimeout(function(){var tr=co.querySelectorAll('.track div');var i=1;var iv=setInterval(function(){if(!tr[i]){clearInterval(iv);return}tr[i].classList.add('on');i++},900)},800)};
 var ce=co.querySelector('#coEnd');if(ce)ce.onclick=function(){closeCo();renderCart()};
}

/* ---------- confetti ---------- */
var cc=D.getElementById('confetti'),cctx=cc.getContext('2d'),bits=[],crun=false;
function confetti(n){cc.width=innerWidth;cc.height=innerHeight;var cols=['#cdb4ee','#e7b7c4','#5b2a5e','#b88aa7','#ffffff'];
 for(var i=0;i<n;i++)bits.push({x:innerWidth/2+(Math.random()-.5)*200,y:innerHeight*.45,vx:(Math.random()-.5)*16,vy:-Math.random()*16-4,r:Math.random()*6.28,vr:(Math.random()-.5)*.3,w:6+Math.random()*6,h:8+Math.random()*10,c:cols[i%5],heart:i%6===0});
 if(!crun){crun=true;requestAnimationFrame(cstep)}}
function cstep(){cctx.clearRect(0,0,cc.width,cc.height);bits=bits.filter(function(b){return b.y<cc.height+40});
 bits.forEach(function(b){b.vy+=.45;b.vx*=.99;b.x+=b.vx;b.y+=b.vy;b.r+=b.vr;cctx.save();cctx.translate(b.x,b.y);cctx.rotate(b.r);cctx.fillStyle=b.c;
  if(b.heart){cctx.font='16px serif';cctx.fillText('♥',-6,6)}else cctx.fillRect(-b.w/2,-b.h/2,b.w,b.h*Math.abs(Math.cos(b.r*2)));cctx.restore()});
 if(bits.length)requestAnimationFrame(cstep);else{crun=false;cctx.clearRect(0,0,cc.width,cc.height)}}
FL.confetti=confetti;

/* ---------- footer ---------- */
var ft=D.createElement('footer');ft.className='ft wrap';ft.setAttribute('data-dark','');
ft.innerHTML='<div class="ft-top"><div><p class="blurb">Makeup made for mature skin. Love your face — at every age.</p><div class="mkts" id="mkts">'+['USD','EUR','GBP','AUD','CAD','DKK','SEK','NZD'].map(function(m,i){return '<button class="'+(i?'':'on')+'">'+m+'</button>'}).join('')+'</div></div>'+
 '<div><h5>Shop</h5><ul><li><a href="shop.html" data-link>All products</a></li><li><a href="shop.html#Eyes" data-link>Eyes</a></li><li><a href="shop.html#Face" data-link>Face</a></li><li><a href="shop.html#Bundles" data-link>Bundles</a></li></ul></div>'+
 '<div><h5>Help</h5><ul><li><a href="https://facelove-cosmetics.com" target="_blank" rel="noopener">Track your order</a></li><li><a href="mailto:support@facelove-cosmetics.com">support@facelove-cosmetics.com</a></li><li><a href="ops.html" data-link>Ops hub (concept)</a></li></ul></div>'+
 '<div><h5>This concept</h5><ul><li><a href="https://facelove-cosmetics.com" target="_blank" rel="noopener">The real store ↗</a></li><li><a href="https://toti-gauna.github.io/Glofy-demo/" target="_blank" rel="noopener">Also by Ignacio · Glofy ↗</a></li></ul></div></div>'+
 '<div class="ft-word"><svg viewBox="0 0 1000 190" preserveAspectRatio="xMidYMid meet"><defs><linearGradient id="fw" x1="0" x2="1"><stop offset="0" stop-color="#cdb4ee"/><stop offset=".5" stop-color="#e7b7c4"/><stop offset="1" stop-color="#b88aa7"/></linearGradient></defs>'+
 '<text x="0" y="160" textLength="1000" lengthAdjust="spacingAndGlyphs" font-family="Fraunces, Georgia, serif" font-weight="300" font-size="210" letter-spacing="-8" fill="url(#fw)">face<tspan font-style="italic">love.</tspan></text></svg></div>'+
 '<div class="ft-bot"><span>Unofficial design concept by Ignacio Gauna. Not affiliated with Facelove. Prices and review counts as listed on facelove-cosmetics.com, Dec 2026.</span><span>Product visuals are 3D renders made for this concept.</span></div>';
D.body.appendChild(ft);
ft.querySelectorAll('.mkts button').forEach(function(b){b.onclick=function(){ft.querySelectorAll('.mkts button').forEach(function(x){x.classList.toggle('on',x===b)});toast(null,null,'Market preview: '+b.textContent+' (concept)')}});

/* compare bar (shop) */
FL.cmp=cmp;
syncBadges();renderCart();
FL.lenis=lenis;FL.lock=lock;FL.open=open;FL.close=close;FL.fly=fly;FL.page=page;FL.leave=leave;
})();
