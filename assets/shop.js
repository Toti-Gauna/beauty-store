(function(){
var D=document,W=window,FL=W.FL,g=W.gsap;
var cat='All',need=null,q='',sort='feat',favOnly=false,cmp=[];
var cats=[['All',null],['Eyes','everlove'],['Face','foundation-stick'],['Bundles','daily-trio'],['Saved',null]];
function catHTML(){D.getElementById('cats').innerHTML=cats.map(function(c){var n=c[0]==='All'?FL.P.length:c[0]==='Saved'?FL.P.filter(function(p){return FL.isFav(p.id)}).length:FL.P.filter(function(p){return p.cat===c[0]}).length;
 var on=(favOnly&&c[0]==='Saved')||(!favOnly&&cat===c[0]);
 return '<button class="catc'+(on?' on':'')+'" data-c="'+c[0]+'"><span class="vis">'+(c[1]?FL.svg(FL.byId[c[1]]):c[0]==='Saved'?'<span style="color:var(--plum);font-size:18px">♥</span>':'<span style="font-family:var(--serif);font-style:italic;font-size:18px">fl</span>')+'</span>'+c[0]+' <small>'+n+'</small></button>'}).join('');
 D.querySelectorAll('.catc').forEach(function(b){b.onclick=function(){var c=b.dataset.c;favOnly=c==='Saved';if(!favOnly)cat=c;history.replaceState(null,'',c==='All'?'shop.html':'#'+(favOnly?'favs':c));catHTML();render()}})}
var needs=['Lashes','Definition','Glow','Fine lines','Routine'];
D.getElementById('needs').innerHTML=needs.map(function(n){return '<button class="fchip" data-n="'+n+'">'+n+'</button>'}).join('');
D.querySelectorAll('.fchip').forEach(function(b){b.onclick=function(){need=need===b.dataset.n?null:b.dataset.n;D.querySelectorAll('.fchip').forEach(function(x){x.classList.toggle('on',x.dataset.n===need)});render()}});
D.getElementById('q').addEventListener('input',function(e){q=e.target.value.toLowerCase().trim();render()});
D.getElementById('sort').onchange=function(e){sort=e.target.value;render()};
function list(){var L=FL.P.filter(function(p){
  if(favOnly&&!FL.isFav(p.id))return false;
  if(!favOnly&&cat!=='All'&&p.cat!==cat)return false;
  if(need&&p.concern.indexOf(need)<0)return false;
  if(q&&(p.name+' '+p.sub+' '+p.cat+' '+p.shades.map(function(s){return s[0]}).join(' ')).toLowerCase().indexOf(q)<0)return false;return true});
 if(sort==='lo')L.sort(function(a,b){return a.price-b.price});if(sort==='hi')L.sort(function(a,b){return b.price-a.price});
 if(sort==='pop')L.sort(function(a,b){return (b.reviews||0)-(a.reviews||0)});if(sort==='save')L.sort(function(a,b){return FL.save(b)-FL.save(a)});return L}
function render(){var L=list(),grid=D.getElementById('sgrid'),featOK=sort==='feat'&&!q&&!need&&!favOnly&&(cat==='All'||cat==='Face');
 grid.innerHTML=L.length?L.map(function(p,i){return FL.card(p,{feat:featOK&&i===0,cmp:true})}).join(''):'<div class="noresult"><div class="serif" style="font-size:34px;color:var(--ink)">'+(favOnly?'No favorites yet':'Nothing matches')+'</div><p>'+(favOnly?'Tap the heart on any product to save it here.':'Try another search or clear the filters.')+'</p></div>';
 if(sort==='feat'&&featOK&&L[0]&&L[0].id!=='foundation-stick'){var fs=L.findIndex(function(p){return p.id==='foundation-stick'});if(fs>0){L.unshift(L.splice(fs,1)[0]);grid.innerHTML=L.map(function(p,i){return FL.card(p,{feat:i===0,cmp:true})}).join('')}}
 D.getElementById('count').textContent=L.length+' product'+(L.length===1?'':'s');
 grid.querySelectorAll('[data-cmp]').forEach(function(b){b.classList.toggle('on',cmp.indexOf(b.dataset.cmp)>-1);b.textContent=cmp.indexOf(b.dataset.cmp)>-1?'✓ Comparing':'+ Compare'});
 if(g)g.fromTo(grid.children,{y:40,opacity:0},{y:0,opacity:1,duration:.8,stagger:.04,ease:'expo.out',overwrite:true})}
FL.showFavs=function(){favOnly=true;catHTML();render();FL.lenis?FL.lenis.scrollTo('#cats',{offset:-120}):0};

/* compare */
D.addEventListener('click',function(e){var b=e.target.closest('[data-cmp]');if(!b)return;e.preventDefault();e.stopPropagation();var id=b.dataset.cmp,i=cmp.indexOf(id);
 if(i>-1)cmp.splice(i,1);else{if(cmp.length>=3){FL.toast(null,null,'Compare up to three products');return}cmp.push(id)}cmpUI()},true);
function cmpUI(){D.querySelectorAll('[data-cmp]').forEach(function(b){var on=cmp.indexOf(b.dataset.cmp)>-1;b.classList.toggle('on',on);b.textContent=on?'✓ Comparing':'+ Compare'});
 D.getElementById('cmpN').textContent=cmp.length;D.getElementById('cmpThs').innerHTML=cmp.map(function(id){return '<span>'+FL.svg(FL.byId[id])+'</span>'}).join('');D.getElementById('cmpbar').classList.toggle('on',cmp.length>0)}
D.getElementById('cmpX').onclick=function(){cmp=[];cmpUI()};
var cm=D.getElementById('cmpModal');
D.getElementById('cmpGo').onclick=function(){if(cmp.length<2){FL.toast(null,null,'Pick at least two products');return}var P=cmp.map(function(id){return FL.byId[id]});
 var rows=[['',function(p){return '<div class="vis">'+FL.svg(p)+'</div>'}],['Product',function(p){return '<b>'+p.name+'</b><br><span style="color:var(--mute)">'+p.sub+'</span>'}],['Price',function(p){return '<b>'+FL.money(p.price)+'</b>'+(p.was?' <s style="color:var(--mute)">'+FL.money(p.was)+'</s>':'')}],
  ['Saving',function(p){return FL.save(p)?FL.save(p)+'%':'—'}],['Reviews',function(p){return p.reviews?p.reviews.toLocaleString('en-US'):'—'}],['Category',function(p){return p.cat}],['Shades',function(p){return p.shades.length>1?p.shades.map(function(s){return '<i class="sw" style="display:inline-block;width:14px;height:14px;vertical-align:-2px;background:'+s[1]+'" title="'+s[0]+'"></i>'}).join(' ')+'<br><small style="color:var(--mute)">'+p.shades.length+' options</small>':p.shades[0][0]}],
  ['Good for',function(p){return p.concern.join(', ')}],['',function(p){return '<button class="btn sm block" data-add="'+p.id+'">Add</button>'}]];
 D.getElementById('cmpT').innerHTML=rows.map(function(r){return '<tr><th>'+r[0]+'</th>'+P.map(function(p){return '<td>'+r[1](p)+'</td>'}).join('')+'</tr>'}).join('');
 FL.open(cm)};
D.getElementById('cmpClose').onclick=function(){FL.close()};

/* initial state from hash */
var h=decodeURIComponent(location.hash.slice(1));if(h==='favs')favOnly=true;else if(['Eyes','Face','Bundles'].indexOf(h)>-1)cat=h;
catHTML();render();
W.addEventListener('storage',catHTML);
var syncFav=FL.toggleFav;FL.toggleFav=function(id){syncFav(id);catHTML();if(favOnly)render()};
FL.onStart(function(){if(!g)return;g.from('.shop-hero .ln>span',{yPercent:110,duration:1.2,stagger:.1,ease:'expo.out'});g.from('.catc',{y:20,opacity:0,stagger:.05,duration:.8,ease:'expo.out',delay:.2})});
})();
