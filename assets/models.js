/* Procedural product models for the Facelove concept (illustrative, not the real packaging) */
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';

const C={lilac:'#c9aee9',lilacD:'#9f7cc4',rose:'#e8b9c8',plum:'#5b2a5e',pearl:'#f3ecf6'};

function labelTex(base,dark,text,sub,opts={}){
  const c=document.createElement('canvas');c.width=1024;c.height=1024;const x=c.getContext('2d');
  const g=x.createLinearGradient(0,0,1024,0);
  const stops=opts.stops||[dark,base,'#fbf6ff',base,dark,base,'#fbf6ff',base,dark];
  stops.forEach((s,i,a)=>g.addColorStop(i/(a.length-1),s));x.fillStyle=g;x.fillRect(0,0,1024,1024);
  x.textAlign='center';x.textBaseline='middle';
  (opts.horizontal?[0,512,1024]:[0,512,1024]).forEach(u=>{x.save();x.translate(u,opts.cy||512);x.rotate(opts.horizontal?0:-Math.PI/2);
    x.fillStyle=opts.ink||'rgba(52,24,56,.82)';x.font='italic 300 '+(opts.size||108)+'px Fraunces';x.fillText(text,0,0);
    if(sub){x.font='500 '+(opts.subSize||24)+'px "DM Mono"';x.fillStyle=opts.subInk||'rgba(52,24,56,.55)';x.fillText(sub,0,opts.horizontal?(opts.size||108)*.75:(opts.size||108)*.7)}
    x.restore()});
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t}

const M={
  pearl:(map)=>new THREE.MeshPhysicalMaterial({map,color:'#ffffff',metalness:.25,roughness:.2,clearcoat:1,clearcoatRoughness:.06,iridescence:.55,iridescenceIOR:1.35,iridescenceThicknessRange:[200,600],sheen:.5,sheenColor:new THREE.Color(C.rose)}),
  chrome:()=>new THREE.MeshPhysicalMaterial({color:'#f4eef6',metalness:1,roughness:.16,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.6}),
  satin:(c)=>new THREE.MeshPhysicalMaterial({color:c,metalness:.0,roughness:.55,sheen:.6,sheenColor:new THREE.Color('#ffffff'),clearcoat:.15}),
  lacquer:(c)=>new THREE.MeshPhysicalMaterial({color:c,metalness:.1,roughness:.18,clearcoat:1,clearcoatRoughness:.04}),
  glass:(tint)=>new THREE.MeshPhysicalMaterial({color:tint||'#e9dcf7',metalness:0,roughness:.03,transparent:true,opacity:.38,clearcoat:1,clearcoatRoughness:.02,specularIntensity:1,envMapIntensity:2.2,depthWrite:false}),
  frost:(tint)=>new THREE.MeshPhysicalMaterial({color:tint||'#f6f0fa',metalness:0,roughness:.3,transparent:true,opacity:.55,clearcoat:1,clearcoatRoughness:.12,envMapIntensity:1.8,depthWrite:false}),
};

function lathe(points,seg=128){const g=new THREE.LatheGeometry(points.map(p=>new THREE.Vector2(p[0],p[1])),seg);
  const pos=g.attributes.position,uv=g.attributes.uv;let mn=1e9,mx=-1e9;for(let i=0;i<pos.count;i++){const y=pos.getY(i);mn=Math.min(mn,y);mx=Math.max(mx,y)}
  for(let i=0;i<pos.count;i++)uv.setY(i,(pos.getY(i)-mn)/(mx-mn||1));uv.needsUpdate=true;return g}
/* rounded capsule profile helper: radius r, from y0 to y1, round radius rr at bottom/top */
function tube(r,y0,y1,rb=.12,rt=.04,openTop=false){const p=[[0,y0]];
  for(let i=0;i<=10;i++){const a=i/10*Math.PI/2;p.push([r-rb+Math.sin(a)*rb,y0+rb-Math.cos(a)*rb])}
  for(let i=0;i<=8;i++){const a=i/8*Math.PI/2;p.push([r-rt+Math.cos(a)*rt,y1-rt+Math.sin(a)*rt])}
  if(!openTop)p.push([0,y1]);return p}
function ring(r,t,y,mat){const m=new THREE.Mesh(new THREE.TorusGeometry(r,t,24,160),mat);m.rotation.x=Math.PI/2;m.position.y=y;return m}
function bristles(len,rad,n,color,h){const geo=new THREE.CylinderGeometry(.006,.004,1,4);geo.translate(0,.5,0);geo.rotateZ(-Math.PI/2);
  const mat=new THREE.MeshStandardMaterial({color,roughness:.6});const im=new THREE.InstancedMesh(geo,mat,n);const m=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),s=new THREE.Vector3(),p=new THREE.Vector3();
  for(let i=0;i<n;i++){const t=i/n,y=-h/2+t*h,a=i*2.399,taper=Math.sin(Math.PI*(.06+t*.88));e.set(0,a,(Math.random()-.5)*.3);q.setFromEuler(e);s.set(rad*(.45+.55*taper),1,1);p.set(0,y,0);m.compose(p,q,s);im.setMatrixAt(i,m)}
  im.userData.mat=mat;return im}

export function mascara({shade='#18141a',open=0}={}){
  const g=new THREE.Group();const H=3.3,r=.5;
  const body=new THREE.Mesh(lathe(tube(r,0,H,.14,.03)),M.pearl(labelTex(C.lilac,C.lilacD,'facelove','EVERLOVE  ·  MASCARA')));g.add(body);
  g.add(ring(r+.004,.022,.42,M.lacquer(C.plum)));
  const neck=new THREE.Mesh(lathe([[0,H],[.26,H],[.26,H+.28],[0,H+.28]]),M.chrome());g.add(neck);
  const cap=new THREE.Group();cap.position.y=H;g.add(cap);
  const cp=[[r+.01,0],[r+.012,1.6],[r-.02,1.66],[0,1.7]];const capM=new THREE.Mesh(lathe(cp),M.chrome());cap.add(capM);
  cap.add(ring(r+.012,.014,.1,M.lacquer(C.plum)));
  const rod=new THREE.Mesh(new THREE.CylinderGeometry(.045,.045,2.2,24),M.chrome());rod.position.y=-1.1;cap.add(rod);
  const brush=new THREE.Group();brush.position.y=-2.55;cap.add(brush);
  brush.add(new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,1.05,12),M.chrome()));
  const br=bristles(.3,.3,1100,shade,1);brush.add(br);
  cap.position.y=H+open*2.9;cap.position.x=open*.25;cap.rotation.z=-open*.18;brush.visible=open>0;
  g.userData={cap,brush,bristleMat:br.userData.mat,H:H+1.7};
  return g}

export function stick({shade='#d2a184'}={}){
  const g=new THREE.Group();const r=.62,H=2.3;
  g.add(new THREE.Mesh(lathe(tube(r,0,H,.16,.05)),M.pearl(labelTex(C.rose,'#b98399','facelove','CHANGING FOUNDATION STICK',{size:96,subSize:20}))));
  const col=new THREE.Mesh(lathe([[r+.006,H],[r+.006,H+.38],[r-.02,H+.42],[r-.06,H+.42],[r-.06,H+.3],[0,H+.3]]),M.chrome());g.add(col);
  g.add(ring(r+.008,.02,H+.03,M.lacquer(C.plum)));
  const bp=[[0,H+.3],[r-.08,H+.3],[r-.08,H+.9]];for(let i=0;i<=16;i++){const a=i/16*Math.PI/2;bp.push([(r-.08)*Math.cos(a),H+.9+Math.sin(a)*.55])}
  const bullet=new THREE.Mesh(lathe(bp),M.satin(shade));g.add(bullet);
  g.userData={H:H+1.5};return g}

export function shadowStick({shade='#7a5848'}={}){
  const g=new THREE.Group();const r=.36,H=3.1;
  g.add(new THREE.Mesh(lathe(tube(r,0,H,.1,.03)),M.pearl(labelTex(C.lilac,C.lilacD,'facelove','SHINE & DEFINE',{size:70,subSize:18}))));
  g.add(new THREE.Mesh(lathe([[r+.004,H],[r+.004,H+.34],[r-.04,H+.36],[0,H+.36]]),M.chrome()));
  const bp=[[0,H+.36],[r-.05,H+.36],[r-.05,H+.6]];for(let i=0;i<=16;i++){const a=i/16*Math.PI/2;bp.push([(r-.05)*Math.cos(a),H+.6+Math.sin(a)*.42])}
  const b=new THREE.Mesh(lathe(bp),M.satin(shade));b.rotation.z=.0;g.add(b);
  const sp=new THREE.Mesh(new THREE.SphereGeometry(r*.9,32,16),new THREE.MeshPhysicalMaterial({color:shade,roughness:.25,metalness:.5,clearcoat:1}));sp.scale.set(1,.06,1);sp.position.y=H+.2;sp.visible=false;g.add(sp);
  g.userData={H:H+1};return g}

export function pencil({shade='#4e3427'}={}){
  const g=new THREE.Group();const r=.14,L=4.6;
  const body=new THREE.Mesh(new THREE.CylinderGeometry(r,r,L,6,1),M.lacquer(C.lilacD));body.position.y=L/2;g.add(body);
  const wood=new THREE.Mesh(new THREE.CylinderGeometry(.06,r*.98,.42,6),new THREE.MeshStandardMaterial({color:'#e8cfae',roughness:.8}));wood.position.y=L+.21;g.add(wood);
  const tip=new THREE.Mesh(new THREE.CylinderGeometry(.006,.06,.2,16),M.satin(shade));tip.position.y=L+.52;g.add(tip);
  const end=new THREE.Mesh(new THREE.CylinderGeometry(r*1.02,r*1.02,.5,32),M.chrome());end.position.y=-.25;g.add(end);
  const sp=new THREE.Group();sp.position.y=-.9;g.add(sp);sp.add(new THREE.Mesh(new THREE.CylinderGeometry(.015,.015,.8,8),M.chrome()));
  const bs=bristles(.18,.17,500,'#2a1d2b',.7);sp.add(bs);
  const lab=new THREE.Mesh(new THREE.CylinderGeometry(r*1.005,r*1.005,1.6,6,1,true),new THREE.MeshBasicMaterial({transparent:true,map:(()=>{const c=document.createElement('canvas');c.width=1024;c.height=128;const x=c.getContext('2d');x.fillStyle='rgba(255,255,255,.85)';x.font='italic 300 70px Fraunces';x.textAlign='center';x.textBaseline='middle';x.fillText('facelove · browgenius',512,64);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t})()}));lab.position.y=L*.55;g.add(lab);
  g.userData={H:L+1.4};return g}

export function serum(){
  const g=new THREE.Group();const r=.62,H=2.3;
  const bottle=new THREE.Mesh(lathe([[0,0],[r-.12,0],[r,.12],[r,H-.35],[r-.05,H-.15],[.3,H-.02],[.3,H+.1],[0,H+.1]]),M.glass('#d9c4f1'));g.add(bottle);
  const liq=new THREE.Mesh(lathe([[0,.06],[r-.14,.06],[r-.08,.16],[r-.08,1.6],[0,1.6]]),new THREE.MeshPhysicalMaterial({color:'#b48ee0',roughness:.15,clearcoat:1,transparent:true,opacity:.75}));g.add(liq);
  const band=new THREE.Mesh(new THREE.CylinderGeometry(r+.01,r+.01,.9,96,1,true),new THREE.MeshPhysicalMaterial({map:labelTex('#f6eefb','#e8dcf3','facelove','IRONBOOST+  ·  LASH SERUM',{horizontal:true,size:110,subSize:28,cy:470}),transparent:true,opacity:.92,roughness:.35,clearcoat:.4}));band.position.y=.95;g.add(band);
  g.add(new THREE.Mesh(lathe([[.32,H],[.34,H+.06],[.34,H+.42],[.3,H+.46],[0,H+.46]]),M.chrome()));
  const bp=[[0,H+.46],[.22,H+.46]];for(let i=0;i<=20;i++){const a=i/20*Math.PI;bp.push([.22+Math.sin(a)*.03,H+.46+i/20*.7])}for(let i=0;i<=12;i++){const a=i/12*Math.PI/2;bp.push([.25*Math.cos(a),H+1.16+Math.sin(a)*.22])}
  g.add(new THREE.Mesh(lathe(bp),M.lacquer(C.plum)));
  const pip=new THREE.Mesh(new THREE.CylinderGeometry(.04,.03,1.9,16),M.glass('#ffffff'));pip.position.y=1.35;g.add(pip);
  g.userData={H:H+1.5};return g}

export function bottle({shade='#d8ab8f'}={}){
  const g=new THREE.Group();const w=1.35,h=2.4,d=.62;
  const b=new THREE.Mesh(new RoundedBoxGeometry(w,h,d,6,.18),M.frost('#ffffff'));b.position.y=h/2;g.add(b);
  const l=new THREE.Mesh(new RoundedBoxGeometry(w-.16,h*.62,d-.16,4,.12),M.satin(shade));l.position.y=h*.33;g.add(l);
  const lab=new THREE.Mesh(new THREE.PlaneGeometry(w*.78,h*.5),new THREE.MeshPhysicalMaterial({map:(()=>{const c=document.createElement('canvas');c.width=512;c.height=640;const x=c.getContext('2d');x.fillStyle='rgba(255,255,255,0)';x.fillRect(0,0,512,640);x.fillStyle='#3b1f3a';x.textAlign='center';x.font='italic 300 96px Fraunces';x.fillText('facelove',256,300);x.font='500 22px "DM Mono"';x.fillText('COLOR CHANGING',256,370);x.fillText('FOUNDATION',256,402);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t})(),transparent:true,roughness:.5}));lab.position.set(0,h*.55,d/2+.012);g.add(lab);
  g.add(new THREE.Mesh(lathe([[0,h],[.3,h],[.3,h+.3],[.26,h+.34],[0,h+.34]]),M.chrome()));
  const pump=new THREE.Mesh(new RoundedBoxGeometry(.5,.32,.36,4,.08),M.lacquer(C.plum));pump.position.set(.08,h+.62,0);g.add(pump);
  const stem=new THREE.Mesh(new THREE.CylinderGeometry(.08,.08,.32,24),M.chrome());stem.position.y=h+.42;g.add(stem);
  const noz=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,.36,16),M.chrome());noz.rotation.z=Math.PI/2;noz.position.set(.45,h+.66,0);g.add(noz);
  g.userData={H:h+.8};return g}

export function primer(){
  const g=new THREE.Group();const H=3.5,r=.62;
  const geo=new THREE.CylinderGeometry(r,r,H,96,40,false);const pos=geo.attributes.position;
  for(let i=0;i<pos.count;i++){const y=pos.getY(i),t=(y+H/2)/H,e=Math.pow(t,1.6);pos.setZ(i,pos.getZ(i)*(1-.9*e));pos.setX(i,pos.getX(i)*(1+.22*e))}geo.computeVertexNormals();
  const tex=labelTex(C.lilac,C.lilacD,'facelove','DREAM SKIN PRIMER',{size:96,subSize:22});
  const t=new THREE.Mesh(geo,M.pearl(tex));t.position.y=H/2+.55;g.add(t);
  const crimp=new THREE.Mesh(new RoundedBoxGeometry(r*2.5,.24,.1,3,.04),M.pearl(tex));crimp.position.y=H+.62;g.add(crimp);
  const cap=new THREE.Mesh(lathe([[0,0],[r*.86,0],[r*.9,.05],[r*.9,.5],[r*.7,.6],[0,.6]]),M.chrome());g.add(cap);
  g.userData={H:H+.8};return g}

export function giftBox({items=[],tone='#e8b9c8'}={}){
  const g=new THREE.Group();
  const pl=new THREE.Mesh(lathe([[0,0],[2.05,0],[2.1,.04],[2.1,.42],[2.06,.46],[0,.46]]),M.satin(tone));g.add(pl);
  g.add(ring(2.105,.03,.3,M.chrome()));
  items.forEach((it,i)=>{const n=items.length,x=(i-(n-1)/2)*(n>3?.95:1.2),m=it();m.scale.setScalar(n>3?.82:.95);m.position.set(x,.46,(i%2)*.55-.2);m.rotation.y=-.3+(i-(n-1)/2)*.12;g.add(m)});
  g.userData={H:3.6};return g}
