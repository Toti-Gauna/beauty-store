(function(){
var D=document,W=window,FL=W.FL,g=W.gsap;
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
var r=rng(42);
var svc={Shopify:['orders.pull','orders.fulfill.push','inventory.sync','products.sync','refunds.pull','customers.sync','discounts.audit','markets.fx.sync'],
 Warehouse:['picks.push','shipments.pull','stock.levels.pull','returns.pull','asn.push','bundles.kit.sync','lot.expiry.check'],
 Tracking:['labels.create','scans.pull','delivered.confirm','exceptions.pull','eta.update','carrier.webhooks','lost.parcel.flag'],
 Zendesk:['tickets.sync','order.context.attach','macros.sync','csat.pull','wismo.autoreply','refund.requests.route'],
 Slack:['alerts.ops','daily.digest','stock.low.alert','failed.jobs.alert','support.sla.alert','reviews.mention']};
var jobs=[];Object.keys(svc).forEach(function(s){svc[s].forEach(function(n){r();r();var st={'scans.pull':'bad','tickets.sync':'warn','eta.update':'warn','inventory.sync':'warn'}[n]||'ok';
 jobs.push({n:n,s:s,st:st,last:Math.floor(r()*14)+1,runs:Math.floor(r()*90)+6,rec:Math.floor(r()*4000),spark:Array.from({length:14},function(){return .2+r()*.8}),
  cron:['*/5 * * * *','*/15 * * * *','0 * * * *','*/10 * * * *','0 6 * * *'][Math.floor(r()*5)],retries:st==='ok'?0:Math.floor(r()*4)+1,owner:['ops','eng','support','cx'][Math.floor(r()*4)]})})});

var errs={bad:['HTTP 429 from carrier API, backoff exhausted','Webhook signature mismatch','Timeout after 30s reading shipments page 14'],warn:['Run took 3.2× the p50 duration','12 records skipped, missing SKU mapping','Heartbeat late by 6 min']};
var lbl={ok:'Healthy',warn:'Degraded',bad:'Failing'};
var filter='all',sel=jobs.find(function(j){return j.n==='scans.pull'});
var errMap={'scans.pull':'HTTP 429 from carrier API, backoff exhausted after 3 retries','tickets.sync':'12 tickets skipped, order number not found in Shopify','eta.update':'Run took 3.2× the p50 duration','inventory.sync':'Heartbeat late by 6 min'};

function kpis(){var c={ok:0,warn:0,bad:0};jobs.forEach(function(j){c[j.st]++});
 D.getElementById('kpis').innerHTML='<div class="kpi"><span>Jobs</span><b>'+jobs.length+'</b><small>across 5 services</small></div><div class="kpi ok"><span>Healthy</span><b>'+c.ok+'</b><small>heartbeat on time</small></div><div class="kpi warn"><span>Degraded</span><b>'+c.warn+'</b><small>slow or partial</small></div><div class="kpi bad"><span>Failing</span><b>'+c.bad+'</b><small>alerted in #ops</small></div>'}
function svcs(){D.getElementById('svcs').innerHTML=Object.keys(svc).map(function(s){var js=jobs.filter(function(j){return j.s===s}),w=js.some(function(j){return j.st==='bad'})?'bad':js.some(function(j){return j.st==='warn'})?'warn':'ok';
 return '<div class="svc"><span class="stt '+w+'"><i></i>'+lbl[w]+'</span><b>'+s+'</b><small>'+js.length+' jobs · p95 '+(200+Math.floor(r()*900))+'ms</small><svg class="spark" viewBox="0 0 90 22" preserveAspectRatio="none" style="width:100%">'+beat(w)+'</svg></div>'}).join('')}
function beat(w){var c=w==='bad'?'#f2738f':w==='warn'?'#f6c56b':'#7fe0a3',d='M0 11';for(var x=0;x<90;x+=15){d+=' L'+(x+5)+' 11 L'+(x+7)+' 3 L'+(x+9)+' 19 L'+(x+11)+' 11 L'+(x+15)+' 11'}return '<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="1.5" class="hb"/>'}
function spark(a,st){var c=st==='bad'?'#f2738f':st==='warn'?'#f6c56b':'#cdb4ee';return '<svg class="spark" viewBox="0 0 90 22"><polyline fill="none" stroke="'+c+'" stroke-width="1.6" points="'+a.map(function(v,i){return (i*90/13).toFixed(1)+','+(21-v*19).toFixed(1)}).join(' ')+'"/></svg>'}
function table(){var L=jobs.filter(function(j){return filter==='all'||j.st!=='ok'});L.sort(function(a,b){var o={bad:0,warn:1,ok:2};return o[a.st]-o[b.st]});
 D.getElementById('jobs').innerHTML=L.map(function(j){return '<tr data-n="'+j.n+'" class="'+(j===sel?'sel':'')+'"><td style="font-family:var(--mono);font-size:12.5px">'+j.n+'</td><td>'+j.s+'</td><td><span class="stt '+j.st+'"><i></i>'+lbl[j.st]+'</span></td><td>'+j.last+' min ago</td><td>'+spark(j.spark,j.st)+'</td><td>'+j.rec.toLocaleString('en-US')+'</td></tr>'}).join('');
 D.querySelectorAll('#jobs tr').forEach(function(tr){tr.onclick=function(){sel=jobs.find(function(j){return j.n===tr.dataset.n});table();detail()}})}
function detail(){var j=sel,e=j.st==='ok'?'—':errMap[j.n];
 D.getElementById('detail').innerHTML=[['Job',j.s.toLowerCase()+'.'+j.n],['Status','<span class="stt '+j.st+'"><i></i>'+lbl[j.st]+'</span>'],['Schedule','<span style="font-family:var(--mono)">'+j.cron+'</span>'],['Last heartbeat',j.last+' min ago'],['Retries',j.retries],['Owner','#'+j.owner],['Last error',e],['Runbook','<a style="text-decoration:underline">runbooks/'+j.s.toLowerCase()+'/'+j.n+'.md</a>']].map(function(k){return '<div class="kv"><span>'+k[0]+'</span><span>'+k[1]+'</span></div>'}).join('')+
 (j.st!=='ok'?'<div style="display:flex;gap:8px;margin-top:6px"><button class="btn light sm" id="rerun">Re-run now</button><button class="btn sm" style="background:rgba(255,255,255,.08)" id="ack">Acknowledge</button></div>':'');
 var rr=D.getElementById('rerun');if(rr)rr.onclick=function(){rr.textContent='Running…';log('o','▶ '+j.n+' manual re-run started');setTimeout(function(){j.st='ok';j.last=0;j.retries=0;log('o','✓ '+j.n+' finished, '+j.rec+' records, heartbeat ok');kpis();svcs();table();detail();FL.toast(null,null,j.n+' is healthy again')},1600)};
 var ak=D.getElementById('ack');if(ak)ak.onclick=function(){log('w','⚑ '+j.n+' acknowledged by you in #ops');FL.toast(null,null,'Acknowledged in Slack #ops (simulated)')}}
function recon(){var o=1284,rows=[['Shopify orders',o,'#cdb4ee'],['Warehouse picks',o-3,'#e7b7c4'],['Carrier first scan',o-17,'#f6c56b'],['Delivered confirmed',o-212,'#7fe0a3'],['WISMO tickets in Zendesk',41,'#b88aa7']];
 D.getElementById('recon').innerHTML=rows.map(function(x,i){var gap=i&&i<3?(rows[i-1][1]-x[1]):0;return '<div class="r"><span>'+x[0]+(gap?' <span style="color:'+(gap>10?'#f2738f':'#f6c56b')+';font-family:var(--mono);font-size:11px">−'+gap+' gap</span>':'')+'</span><span style="font-family:var(--mono)">'+x[1].toLocaleString('en-US')+'</span><div class="tr"><i style="width:'+(x[1]/o*100)+'%;background:'+x[2]+'"></i></div></div>'}).join('')+
 '<p style="margin:4px 0 0;font-size:12.5px;color:#a99bb0">17 parcels picked but never scanned. scans.pull is failing, so this gap is expected to close after a successful re-run.</p>'}
var dlq=[{id:'evt_8f21',job:'scans.pull',why:'429 rate limited'},{id:'evt_8f2c',job:'scans.pull',why:'429 rate limited'},{id:'evt_77a0',job:'tickets.sync',why:'Missing order id'},{id:'evt_6e19',job:'carrier.webhooks',why:'Signature mismatch'}];
function dq(){D.getElementById('dlqN').textContent=dlq.length+' events';D.getElementById('dlq').innerHTML=dlq.length?dlq.map(function(d,i){return '<div class="d"><span><b style="font-family:var(--mono);font-size:12px">'+d.id+'</b> · '+d.job+'<br><small style="color:#a99bb0">'+d.why+' · idempotency key '+d.id.replace('evt','idem')+'</small></span><button data-r="'+i+'">Replay</button></div>'}).join(''):'<p style="color:#7fe0a3;margin:0">Queue empty ✓</p>';
 D.querySelectorAll('[data-r]').forEach(function(b){b.onclick=function(){var d=dlq.splice(+b.dataset.r,1)[0];log('o','↻ replayed '+d.id+' ('+d.job+'), dedup by '+d.id.replace('evt','idem'));dq()}})}
var logEl=D.getElementById('log');
function log(c,t){var n=new Date(),ts=n.toTimeString().slice(0,8),l=D.createElement('div');l.className=c;l.textContent=ts+'  '+t;logEl.appendChild(l);if(logEl.children.length>80)logEl.firstChild.remove();logEl.scrollTop=logEl.scrollHeight}
var msgs=[['','orders.pull fetched 14 orders (USD 9, EUR 3, GBP 2)'],['','inventory.sync updated 22 SKUs'],['o','picks.push sent 11 picks to warehouse'],['','tickets.sync 6 new, 3 linked to orders'],['w','scans.pull retry 2/3 after 429'],['','delivered.confirm 38 parcels delivered'],['','eta.update refreshed 104 ETAs'],['o','daily.digest posted to #ops'],['e','scans.pull failed, alert sent to #ops'],['','csat.pull 9 responses'],['w','stock.low.alert Everlove Mascara · Intense Black under threshold']];
var mi=0;function stream(){var m=msgs[mi++%msgs.length];log(m[0],m[1])}
for(var i=0;i<8;i++)stream();setInterval(stream,2200);
setInterval(function(){D.getElementById('clock').textContent=new Date().toTimeString().slice(0,8)+' local';jobs.forEach(function(j){if(j.st==='ok'&&r()<.15){j.last=0}else if(r()<.3)j.last++});},1000);
D.getElementById('fAll').onclick=function(){filter='all';table()};D.getElementById('fBad').onclick=function(){filter='bad';table()};
kpis();svcs();table();detail();recon();dq();
FL.onStart(function(){if(!g)return;g.from('.ops-hero > *',{y:40,opacity:0,duration:1,stagger:.08,ease:'expo.out'});g.from('.kpi,.svc,.panel,.why',{y:40,opacity:0,duration:1,stagger:.04,ease:'expo.out',delay:.2});
 D.querySelectorAll('.hb').forEach(function(p){var L=p.getTotalLength();g.fromTo(p,{strokeDasharray:L,strokeDashoffset:L},{strokeDashoffset:0,duration:2.4,ease:'none',repeat:-1})})});
})();
