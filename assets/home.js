(function(){
var D=document,W=window,FL=W.FL,g=W.gsap;

/* best sellers */
/* silk backgrounds */
if(W.Silk){Silk(D.getElementById('silk'),['#d8c3f1','#f7f0f4','#f0cfdb','#ffffff'],{scale:.55});
  var nw=D.querySelector('.news');if(nw){var sc=D.createElement('canvas');sc.className='silk';sc.style.cssText='position:absolute;inset:0;width:100%;height:100%;z-index:0';nw.prepend(sc);Array.from(nw.children).forEach(function(c){if(c!==sc){c.style.position='relative';c.style.zIndex=1}});Silk(sc,['#87498a','#3f1c45','#a46a95','#f0c4d2'],{scale:.45,speed:.7,offset:40})}}

/* the edit rail */
var EDIT=[['everlove','No. 1 for mature lashes','Everlove','<em>Mascara</em>','#efe4f8','#e2d2f3'],['foundation-stick','The glow stick','Changing','<em>Foundation</em> Stick','#f8e6ec','#efd2dc'],['ironboost','Lash care','IronBoost<em>+</em>','Serum','#ece6f6','#dcd0ee'],['shine-define','Five shades','Shine &amp;','<em>Define</em>','#f4e7e4','#e9d3cf'],['browgenius','Brows, redrawn','Brow<em>Genius</em>','Pencil','#efe9ef','#ddd3e2'],['daily-trio','The everyday set','Daily','<em>Routine</em> Trio','#f6e6ee','#e8d0de']];
D.getElementById('editTrack').innerHTML=EDIT.map(function(e,i){var p=FL.byId[e[0]];return '<article class="ep" style="--epbg:radial-gradient(90% 90% at 80% 50%,'+e[4]+','+e[5]+')"><span class="num">0'+(i+1)+'</span>'+
  '<div class="txt"><span class="k">'+e[1]+'</span><h3>'+e[2]+'<br>'+e[3]+'</h3>'+(p.reviews?'<span class="rv"><span class="stars">★★★★★</span> '+p.reviews.toLocaleString('en-US')+' reviews</span>':'')+'<p>'+p.copy+'</p>'+
  '<div class="pr">'+FL.money(p.price)+(p.was?'<s>'+FL.money(p.was)+'</s><span class="tg save">Save '+FL.save(p)+'%</span>':'')+'</div>'+
  '<div class="acts"><button class="btn" data-add="'+p.id+'">Add to bag <span class="arr">→</span></button><button class="btn ghost" data-qv="'+p.id+'">Quick view</button></div></div>'+
  '<div class="pic" data-qv="'+p.id+'" data-cur="View">'+FL.svg(p,null,{view:i%2?'alt':'front'})+'</div></article>'}).join('');

/* index list with floating preview */
var ixEl=D.getElementById('ix'),fl=D.getElementById('ixFloat'),fimg=fl.querySelector('.ix-img');
ixEl.innerHTML=FL.P.map(function(p,i){return '<div class="ixr" data-qv="'+p.id+'"><span class="n">'+(i<9?'0':'')+(i+1)+'</span><span class="th">'+FL.svg(p)+'</span><span class="t">'+p.name+'<small>'+p.sub+'</small></span><span class="c">'+p.cat+(p.reviews?' · '+p.reviews.toLocaleString('en-US')+' reviews':'')+'</span><span class="p">'+FL.money(p.price)+(p.was?'<s>'+FL.money(p.was)+'</s>':'')+'</span><span class="go">→</span></div>'}).join('');
var fx=0,fy=0,ftx=0,fty=0,fon=false;
ixEl.addEventListener('mousemove',function(e){ftx=e.clientX;fty=e.clientY});
ixEl.querySelectorAll('.ixr').forEach(function(r){r.addEventListener('mouseenter',function(){var p=FL.byId[r.dataset.qv];fimg.innerHTML=FL.svg(p);fl.classList.add('on');fon=true});});
ixEl.addEventListener('mouseleave',function(){fl.classList.remove('on');fon=false});
(function fl2(){requestAnimationFrame(fl2);if(!fon&&!fl.classList.contains('on'))return;var dx=ftx-fx;fx+=dx*.14;fy+=(fty-fy)*.14;fl.style.left=fx+'px';fl.style.top=fy+'px';fl.style.rotate=Math.max(-12,Math.min(12,dx*.08))+'deg'})();

/* word reveal setup */
D.querySelectorAll('.reveal').forEach(function(el){
  var out='';el.childNodes.forEach(function(n){
    if(n.nodeType===3){n.textContent.split(/(\s+)/).forEach(function(w){out+=/^\s+$/.test(w)?w:(w?'<span class="w"><span>'+w+'</span></span>':'')})}
    else{var c=n.cloneNode(false);c.innerHTML=n.textContent.split(' ').map(function(w){return '<span class="w"><span>'+w+'</span></span>'}).join(' ');out+=c.outerHTML}});
  el.innerHTML=out});

/* hero 3D tone swatches */
D.querySelectorAll('[data-tone]').forEach(function(b){b.onclick=function(){D.querySelectorAll('[data-tone]').forEach(function(x){x.classList.toggle('on',x===b)});D.getElementById('shName').textContent=b.dataset.n;W.dispatchEvent(new CustomEvent('fl:tone',{detail:b.dataset.tone}));
  var a=D.querySelector('#story [data-add]');if(a)a.dataset.shade=b.dataset.n}});

/* ---------- EYE SVG ---------- */
var eye=D.getElementById('eye'),NS='http://www.w3.org/2000/svg',lashes=[],lashCol='#18141a';
(function(){var h='<defs><radialGradient id="iris" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#1b1220"/><stop offset=".35" stop-color="#5b2a5e"/><stop offset=".8" stop-color="#b88aa7"/><stop offset="1" stop-color="#3b1f3a"/></radialGradient>'+
  '<linearGradient id="lid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e7b7c4" stop-opacity=".0"/><stop offset="1" stop-color="#e7b7c4" stop-opacity=".35"/></linearGradient>'+
  '<clipPath id="eyeClip"><path d="M80 230 Q300 60 520 230 Q300 360 80 230Z"/></clipPath></defs>'+
  '<path d="M60 170 Q300 20 540 170" fill="none" stroke="#cdb4ee" stroke-opacity=".25" stroke-width="2"/>'+
  '<path d="M80 230 Q300 60 520 230 Q300 360 80 230Z" fill="#f8f3f1"/>'+
  '<g clip-path="url(#eyeClip)"><circle cx="300" cy="225" r="88" fill="url(#iris)"/><circle cx="300" cy="225" r="36" fill="#120a14"/><circle cx="330" cy="196" r="14" fill="#fff" opacity=".85"/><path d="M80 230 Q300 60 520 230 L520 120 L80 120Z" fill="url(#lid)"/></g>'+
  '<path d="M80 230 Q300 60 520 230" fill="none" stroke="#241726" stroke-width="5" stroke-linecap="round"/>'+
  '<path d="M80 230 Q300 360 520 230" fill="none" stroke="#b88aa7" stroke-opacity=".6" stroke-width="2"/><g id="lashG"></g><g id="spark"></g>';
  eye.innerHTML=h;var G=eye.querySelector('#lashG');
  function bez(t){var x=(1-t)*(1-t)*80+2*(1-t)*t*300+t*t*520,y=(1-t)*(1-t)*230+2*(1-t)*t*60+t*t*230;return[x,y]}
  for(var i=0;i<34;i++){var t=.06+.88*i/33,p=bez(t),dx=2*(1-t)*(300-80)+2*t*(520-300),dy=2*(1-t)*(60-230)+2*t*(230-60),n=Math.hypot(dx,dy),nx=dy/n,ny=-dx/n;
    var edge=Math.sin(Math.PI*t),L=26+18*edge,curl=(t-.5)*36,
    d='M'+p[0]+' '+p[1]+' q '+(nx*L*.5+curl*.3)+' '+(ny*L*.5)+' '+(nx*L+curl)+' '+(ny*L-6);
    var pa=D.createElementNS(NS,'path');pa.setAttribute('d',d);pa.setAttribute('stroke',lashCol);pa.setAttribute('stroke-width',(2.2+1.4*edge).toFixed(2));pa.setAttribute('fill','none');pa.setAttribute('stroke-linecap','round');
    pa.style.transformOrigin=p[0]+'px '+p[1]+'px';pa.style.transformBox='view-box';G.appendChild(pa);lashes.push(pa)}
  var S=eye.querySelector('#spark');for(var k=0;k<14;k++){var c=D.createElementNS(NS,'path');var x=90+Math.random()*420,y=40+Math.random()*120;c.setAttribute('d','M'+x+' '+(y-7)+' L'+(x+2)+' '+(y-2)+' L'+(x+7)+' '+y+' L'+(x+2)+' '+(y+2)+' L'+x+' '+(y+7)+' L'+(x-2)+' '+(y+2)+' L'+(x-7)+' '+y+' L'+(x-2)+' '+(y-2)+'Z');c.setAttribute('fill',k%2?'#cdb4ee':'#e7b7c4');c.setAttribute('opacity','0');S.appendChild(c)}
})();
W.addEventListener('fl:tone',function(e){lashes.forEach(function(l){l.setAttribute('stroke',e.detail)})});

/* ---------- SHADE LAB ---------- */
var tones=FL.byId['foundation-stick'].shades,tone=0,labC=D.getElementById('labC'),lx=.5,layers=[];
D.getElementById('tones').innerHTML=tones.map(function(t,i){return '<button class="tone'+(i?'':' on')+'" data-i="'+i+'"><i style="background:linear-gradient(135deg,'+t[1]+','+shade(t[1],18)+')"></i>'+t[0]+'</button>'}).join('');
D.getElementById('meter').innerHTML=[['Finish','Natural glow'],['Format','Creamy stick'],['Made for','Mature skin']].map(function(m){return '<div class="m"><span style="color:var(--mute)">'+m[0]+'</span><span style="font-weight:600;grid-column:span 2">'+m[1]+'</span></div>'}).join('');
function shade(hex,amt){var n=parseInt(hex.slice(1),16),r=Math.min(255,Math.max(0,(n>>16)+amt)),g2=Math.min(255,Math.max(0,((n>>8)&255)+amt)),b=Math.min(255,Math.max(0,(n&255)+amt));return 'rgb('+r+','+g2+','+b+')'}
function buildLayers(){var r=labC.getBoundingClientRect(),dpr=Math.min(2,devicePixelRatio||1),w=Math.round(r.width*dpr),h=Math.round(r.height*dpr);if(!w||!h)return;labC.width=w;labC.height=h;
  var base=tones[tone][1];layers=[0,1].map(function(on){var c=D.createElement('canvas');c.width=w;c.height=h;var x=c.getContext('2d');
   var gr=x.createLinearGradient(0,0,w,h);gr.addColorStop(0,shade(base,on?22:10));gr.addColorStop(.6,base);gr.addColorStop(1,shade(base,on?-4:-18));x.fillStyle=gr;x.fillRect(0,0,w,h);
   var rnd=mulberry(7);
   if(!on){for(var i=0;i<26;i++){var px=rnd()*w,py=rnd()*h,rr=(30+rnd()*90)*dpr;var rg=x.createRadialGradient(px,py,0,px,py,rr);rg.addColorStop(0,'rgba(196,110,118,'+(.03+rnd()*.06)+')');rg.addColorStop(1,'rgba(196,96,108,0)');x.fillStyle=rg;x.fillRect(px-rr,py-rr,rr*2,rr*2)}
     for(var i2=0;i2<40;i2++){var px2=rnd()*w,py2=rnd()*h,rr2=(3+rnd()*10)*dpr;x.fillStyle='rgba(120,70,60,'+(.02+rnd()*.04)+')';x.beginPath();x.arc(px2,py2,rr2,0,6.28);x.fill()}
     x.strokeStyle='rgba(80,40,40,.13)';x.lineWidth=1.4*dpr;for(var l=0;l<16;l++){var sx=rnd()*w,sy=rnd()*h;x.beginPath();x.moveTo(sx,sy);x.bezierCurveTo(sx+40*dpr,sy-10*dpr,sx+80*dpr,sy+12*dpr,sx+(120+rnd()*80)*dpr,sy+rnd()*10*dpr);x.stroke()}}
   else{var hg=x.createRadialGradient(w*.62,h*.35,0,w*.62,h*.35,w*.55);hg.addColorStop(0,'rgba(255,255,255,.42)');hg.addColorStop(.5,'rgba(255,240,245,.12)');hg.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=hg;x.fillRect(0,0,w,h);
     for(var s=0;s<260;s++){x.fillStyle='rgba(255,255,255,'+(rnd()*.35)+')';x.fillRect(rnd()*w,rnd()*h,1.2*dpr,1.2*dpr)}}
   var img=x.getImageData(0,0,w,h),d=img.data;for(var k=0;k<d.length;k+=4){var nz=(rnd()-.5)*(on?6:16);d[k]+=nz;d[k+1]+=nz;d[k+2]+=nz}x.putImageData(img,0,0);return c});drawLab()}
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function drawLab(){if(!layers.length)return;var x=labC.getContext('2d'),w=labC.width,h=labC.height,sx=Math.round(w*lx);x.drawImage(layers[0],0,0);x.drawImage(layers[1],sx,0,w-sx,h,sx,0,w-sx,h);
  x.fillStyle='#fff';x.fillRect(sx-1.5,0,3,h);x.beginPath();x.arc(sx,h/2,26*(w/labC.clientWidth),0,6.28);x.fill();x.fillStyle='#241726';x.font=(15*(w/labC.clientWidth))+'px Manrope, sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('‹ ›',sx,h/2)}
var dragging=false;function setX(e){var r=labC.getBoundingClientRect(),cx=(e.touches?e.touches[0].clientX:e.clientX);lx=Math.min(.97,Math.max(.03,(cx-r.left)/r.width));drawLab()}
labC.addEventListener('pointerdown',function(e){dragging=true;setX(e);labC.setPointerCapture(e.pointerId)});labC.addEventListener('pointermove',function(e){if(dragging)setX(e)});labC.addEventListener('pointerup',function(){dragging=false});
labC.style.touchAction='pan-y';
D.querySelectorAll('.tone').forEach(function(b){b.onclick=function(){tone=+b.dataset.i;D.querySelectorAll('.tone').forEach(function(x){x.classList.toggle('on',x===b)});D.getElementById('labAdd').innerHTML='Add '+tones[tone][0]+' <span class="arr">→</span>';var lp=D.getElementById('labPv');lp.innerHTML=FL.svg(FL.byId['foundation-stick'],tones[tone][1]);if(g)g.from(lp.firstChild,{y:30,opacity:0,duration:.8,ease:'expo.out'});buildLayers()}});
D.getElementById('labAdd').onclick=function(e){FL.add('foundation-stick',tones[tone][0]);FL.fly(e.currentTarget)};
var rT;W.addEventListener('resize',function(){clearTimeout(rT);rT=setTimeout(buildLayers,150)});

/* ---------- QUIZ ---------- */
var qa={},qi=0,steps=D.querySelectorAll('.qstep'),prog=D.querySelectorAll('.qprog i'),qBack=D.getElementById('qBack'),qCount=D.getElementById('qCount');
function goQ(n){qi=n;steps.forEach(function(s,i){s.classList.toggle('on',i===n)});prog.forEach(function(p,i){p.classList.toggle('on',i<=n)});qBack.style.visibility=n>0?'visible':'hidden';qCount.textContent=n<3?(n+1)+' / 3':'Your routine';if(n===3)result()}
D.querySelectorAll('.qstep .opt').forEach(function(o){o.onclick=function(){var s=+o.closest('.qstep').dataset.q;qa[s]=o.dataset.v;o.parentNode.querySelectorAll('.opt').forEach(function(x){x.classList.toggle('on',x===o)});setTimeout(function(){goQ(s+1)},320)}});
qBack.onclick=function(){if(qi>0)goQ(qi-1)};
function result(){var f=qa[0],t=+qa[1],sh=qa[2]==='?'?'Natural / Medium':qa[2],picks;
  if(f==='Lashes')picks=t>=5||t===0?['everlove','ironboost']:['everlove'];
  else if(f==='Definition')picks=t>=5?['shine-define','browgenius','everlove']:['browgenius'];
  else if(f==='Glow')picks=t>=5?['dream-primer','foundation-stick']:['foundation-stick'];
  else picks=['daily-trio'];
  var hero=FL.byId[picks[0]],tot=picks.reduce(function(s,id){return s+FL.byId[id].price},0);
  D.getElementById('qres').innerHTML='<div class="pvw">'+FL.svg(hero)+'</div><div><span class="mono" style="color:var(--plum)">Your '+(t===2?'two-minute':t===10?'ten-minute':'everyday')+' routine</span>'+
   '<h3 style="font-family:var(--serif);font-weight:300;font-size:clamp(30px,3.4vw,52px);margin:10px 0 16px;letter-spacing:-.03em;line-height:1">'+picks.map(function(id){return FL.byId[id].name}).join(' <span class="it" style="color:var(--plum)">+</span> ')+'</h3>'+
   '<p style="color:var(--mute);margin:0 0 20px;max-width:52ch">'+hero.copy+(picks.indexOf('foundation-stick')>-1?' We picked the <b>'+sh+'</b> shade for you.':'')+'</p>'+
   '<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center"><button class="btn" id="qAdd">Add '+(picks.length>1?'all '+picks.length:'it')+' · '+FL.money(tot)+' <span class="arr">→</span></button><button class="btn ghost" id="qRe">Start over</button></div></div>';
  D.getElementById('qAdd').onclick=function(e){picks.forEach(function(id,i){FL.add(id,id==='foundation-stick'?sh:null,1,i>0)});FL.fly(e.currentTarget);FL.confetti(70)};
  D.getElementById('qRe').onclick=function(){qa={};D.querySelectorAll('.opt.on').forEach(function(o){o.classList.remove('on')});goQ(0)};
  if(g)g.from('#qres .pvw .pv',{y:60,rotate:-12,opacity:0,duration:1,ease:'expo.out'})}

/* ---------- ROUTINE BUILDER ---------- */
var pool=['everlove','foundation-stick','ironboost','shine-define','browgenius','dream-primer'],picked=[];
D.getElementById('bgrid').innerHTML=pool.map(function(id){var p=FL.byId[id];return '<button class="bitem" data-b="'+id+'"><span class="ck">'+FL.I.check+'</span><div class="vis">'+FL.svg(p)+'</div><b>'+p.name+'</b><span class="price">'+FL.money(p.price)+(p.was?'<s>'+FL.money(p.was)+'</s>':'')+'</span></button>'}).join('');
D.querySelectorAll('.bitem').forEach(function(b){b.onclick=function(){var id=b.dataset.b,i=picked.indexOf(id);if(i>-1)picked.splice(i,1);else{if(picked.length>=4){FL.toast(null,null,'Four is the sweet spot. Remove one first.');return}picked.push(id)}b.classList.toggle('on',i<0);tray()}});
function tray(){var n=picked.length,t=picked.reduce(function(s,id){return s+FL.byId[id].price},0);
  D.getElementById('slots').innerHTML=[0,1,2,3].map(function(i){var id=picked[i];return id?'<div class="slot f">'+FL.svg(FL.byId[id])+'</div>':'<div class="slot">0'+(i+1)+'</div>'}).join('');
  D.getElementById('tier').style.transform='scaleX('+(n/4)+')';D.getElementById('trayN').textContent=n+' of 4 picked';
  D.getElementById('trayHint').textContent=n>=3?'Bundle match found':'Pick '+(3-n)+' more for bundle savings';
  var tEl=D.getElementById('trayT');if(g){var o={v:parseFloat(tEl.textContent.replace('$',''))||0};g.to(o,{v:t,duration:.6,ease:'power2.out',onUpdate:function(){tEl.textContent='$'+Math.round(o.v)}})}else tEl.textContent='$'+t;
  var bb=D.getElementById('trayBundle'),tr=FL.byId['daily-trio'];
  bb.innerHTML=n>=3?'<div style="background:rgba(255,255,255,.08);border-radius:16px;padding:14px;display:flex;gap:12px;align-items:center"><div style="width:52px;height:60px;background:rgba(255,255,255,.08);border-radius:12px;display:grid;place-items:center;flex:none">'+FL.svg(tr)+'</div><div style="font-size:13px;line-height:1.4"><b style="font-size:14px">Daily Routine Trio · $55</b><br><span style="color:var(--silver)">Real bundle, listed at $79. Worth a look before you buy separately.</span></div><button class="btn sm light" data-add="daily-trio" style="flex:none">Add</button></div>':'';
  var ta=D.getElementById('trayAdd');ta.disabled=!n;ta.style.opacity=n?1:.5}
tray();
D.getElementById('trayAdd').onclick=function(e){picked.forEach(function(id,i){FL.add(id,null,1,i>0)});FL.fly(e.currentTarget)};

/* newsletter */
D.getElementById('nl').onsubmit=function(e){e.preventDefault();var f=e.target;f.innerHTML='<span style="padding:14px 18px;font-weight:600">Thank you ♡ (concept, nothing was sent)</span>';FL.confetti(80)};

/* ---------- MOTION ---------- */
FL.onStart(function(){
  buildLayers();
  if(!g||!W.ScrollTrigger)return;
  var tl=g.timeline();
  tl.from('.hx .ln>span',{yPercent:115,duration:1.4,stagger:.1,ease:'expo.out'})
    .from('.hero-sub .ln>span',{yPercent:110,duration:1,ease:'expo.out'},.4)
    .from('.hero-meta>*,.hero-stats span',{y:30,opacity:0,duration:1,stagger:.07,ease:'expo.out'},.5)
    .from('#silk',{opacity:0,scale:1.1,duration:2,ease:'expo.out'},0);
  g.to('.hx .l1',{xPercent:-12,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
  g.to('.hx .l2',{xPercent:10,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
  g.to('.hero-type,.hero-meta,.hero-stats',{opacity:0,y:-60,ease:'none',scrollTrigger:{trigger:'.hero',start:'20% top',end:'80% top',scrub:true}});
  /* edit rail */
  var mmE=g.matchMedia();
  mmE.add('(min-width:901px)',function(){var tr=D.getElementById('editTrack'),dist=function(){return tr.scrollWidth-innerWidth};
    var tw=g.to(tr,{x:function(){return -dist()},ease:'none',scrollTrigger:{trigger:'.edit-pin',start:'top top',end:function(){return '+='+dist()},pin:true,scrub:.8,invalidateOnRefresh:true,
      onUpdate:function(self){var n=Math.min(6,Math.floor(self.progress*5.999)+1);D.getElementById('editN').textContent='0'+n;D.getElementById('editBar').style.transform='scaleX('+(.16+self.progress*.84)+')'}}});
    D.querySelectorAll('.ep .pic .pv').forEach(function(im){g.fromTo(im,{xPercent:18,rotate:6},{xPercent:-18,rotate:-6,ease:'none',scrollTrigger:{trigger:im.closest('.ep'),containerAnimation:tw,start:'left right',end:'right left',scrub:true}})});
  });
  g.from('.ixr',{y:40,opacity:0,duration:1,stagger:.05,ease:'expo.out',scrollTrigger:{trigger:'#ix',start:'top 85%'}});
  var mq=D.getElementById('mqT');g.to(mq,{xPercent:-50,ease:'none',repeat:-1,duration:40});
  g.fromTo(mq,{x:0},{x:-300,ease:'none',scrollTrigger:{trigger:'.mq',start:'top bottom',end:'bottom top',scrub:true}});
  D.querySelectorAll('.reveal').forEach(function(el){g.from(el.querySelectorAll('.w>span'),{yPercent:110,duration:1,stagger:.05,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 85%'}})});
  /* story */
  var st=D.querySelectorAll('.story .st'),bars=D.querySelectorAll('.story .bar b'),spark=D.querySelectorAll('#spark path');
  g.set(lashes,{scale:.45,opacity:.55});g.set(st[0],{opacity:1});
  var mm=g.matchMedia();
  mm.add('(min-width:901px)',function(){
    var s=g.timeline({scrollTrigger:{trigger:'.story .pin',start:'top top',end:'+=220%',pin:true,scrub:.6}});
    s.to(bars[0],{scaleX:1,duration:1},0).to(lashes,{scale:.8,opacity:.85,duration:1,stagger:{each:.01,from:'center'}},0)
     .to(st[0],{opacity:0,y:-20,duration:.3},1).fromTo(st[1],{opacity:0,y:20},{opacity:1,y:0,duration:.3},1.05)
     .to(bars[1],{scaleX:1,duration:1},1.05).to(lashes,{scale:1.2,opacity:1,duration:1,stagger:{each:.01,from:'edges'}},1.05)
     .to(spark,{opacity:1,scale:1,duration:.4,stagger:.03},1.4)
     .to(st[1],{opacity:0,y:-20,duration:.3},2.1).fromTo(st[2],{opacity:0,y:20},{opacity:1,y:0,duration:.3},2.15)
     .to(bars[2],{scaleX:1,duration:.9},2.15).to('#eye',{rotate:-3,scale:1.04,duration:1,transformOrigin:'50% 50%'},2.15)
     .add(function(){},3.1);
    var cols=['#18141a','#5a3a2c','#24357a'],ci=0;
    ScrollTrigger.create({trigger:'.story .pin',start:'top top',end:'+=220%',onUpdate:function(self){var c=self.progress>.72?Math.floor((self.progress-.72)/.093)%3:0;if(c!==ci){ci=c;lashes.forEach(function(l){l.setAttribute('stroke',cols[c])})}}});
  });
  mm.add('(max-width:900px)',function(){
    g.set(st,{position:'relative',opacity:1,inset:'auto'});D.querySelector('.story .steps').style.height='auto';
    g.to(lashes,{scale:1.2,opacity:1,stagger:{each:.02,from:'center'},duration:1.4,ease:'expo.out',scrollTrigger:{trigger:'.lashstage',start:'top 70%'}});
    g.to(spark,{opacity:1,stagger:.05,scrollTrigger:{trigger:'.lashstage',start:'top 60%'}});g.set(bars,{scaleX:1});
  });
  g.from('.lab-vis,.lab-side',{y:60,opacity:0,duration:1.1,stagger:.12,ease:'expo.out',scrollTrigger:{trigger:'.lab',start:'top 80%'}});
  g.from('.quiz',{clipPath:'inset(10% 6% 10% 6% round 40px)',duration:1.4,ease:'expo.out',scrollTrigger:{trigger:'.quiz',start:'top 85%'}});
  g.from('.bitem',{y:50,opacity:0,duration:1,stagger:.06,ease:'expo.out',scrollTrigger:{trigger:'.builder',start:'top 80%'}});
  g.from('.perk',{y:50,opacity:0,duration:1,stagger:.08,ease:'expo.out',scrollTrigger:{trigger:'.perks',start:'top 85%'}});
  D.querySelectorAll('.nums b').forEach(function(b){var n=+b.dataset.n,o={v:0};g.to(o,{v:n,duration:2,ease:'power3.out',scrollTrigger:{trigger:b,start:'top 90%'},onUpdate:function(){b.textContent=Math.round(o.v).toLocaleString('en-US')+(b.dataset.s||'')}})});
  g.from('.news',{y:80,opacity:0,scale:.96,duration:1.2,ease:'expo.out',scrollTrigger:{trigger:'.news',start:'top 85%'}});
  g.from('.ft-word text',{y:120,opacity:0,duration:1.4,ease:'expo.out',scrollTrigger:{trigger:'.ft-word',start:'top 95%'}});
  var nwrap=D.querySelector('.news');for(var i=0;i<5;i++){var pe=D.createElement('i');pe.className='petal';var s=60+Math.random()*120;pe.style.cssText='width:'+s+'px;height:'+s*.7+'px;left:'+Math.random()*100+'%;top:'+Math.random()*100+'%';nwrap.appendChild(pe);g.to(pe,{y:'random(-40,40)',x:'random(-40,40)',rotate:'random(-60,60)',duration:'random(5,9)',repeat:-1,yoyo:true,ease:'sine.inOut'})}
});
})();
