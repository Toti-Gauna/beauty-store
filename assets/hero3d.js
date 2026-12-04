import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {mascara} from './models.js';

const cv=document.getElementById('three');
if(cv){
await Promise.race([Promise.all([document.fonts.load('italic 300 40px Fraunces'),document.fonts.load('500 20px "DM Mono"')]),new Promise(r=>setTimeout(r,1500))]);
const R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'high-performance'});
R.setPixelRatio(Math.min(2,devicePixelRatio||1));R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.12;R.outputColorSpace=THREE.SRGBColorSpace;
const S=new THREE.Scene();const pm=new THREE.PMREMGenerator(R);S.environment=pm.fromScene(new RoomEnvironment(R),.03).texture;
const C=new THREE.PerspectiveCamera(24,1,.1,100);
const key=new THREE.DirectionalLight('#fff6fa',2.2);key.position.set(3,8,6);S.add(key);
const rim=new THREE.DirectionalLight('#d9c2ff',3);rim.position.set(-6,3,-4);S.add(rim);
const fill=new THREE.DirectionalLight('#ffd9e6',1);fill.position.set(5,0,6);S.add(fill);

const M=mascara({shade:'#18141a',open:0});const G=new THREE.Group();G.add(M);S.add(G);
M.position.y=-2.5;
const {cap,brush,bristleMat}=M.userData;
const pearls=[];const pm2=c=>new THREE.MeshPhysicalMaterial({color:c,roughness:.12,clearcoat:1,iridescence:.9,iridescenceIOR:1.4,sheen:1,sheenColor:new THREE.Color('#ffffff'),envMapIntensity:1.4});
[['#f4ecf6',.34,[-2.2,1.9,-1.5]],['#e8b9c8',.22,[1.9,-1.6,.6]],['#cdb4ee',.46,[2.3,2.1,-2.4]],['#ffffff',.15,[-1.6,-2.2,.9]],['#e8b9c8',.11,[-2.5,.1,1.2]]].forEach(([c,s,p],i)=>{
  const m=new THREE.Mesh(new THREE.SphereGeometry(s,64,64),pm2(c));m.position.set(...p);m.userData={b:new THREE.Vector3(...p),ph:i*1.7};S.add(m);pearls.push(m)});

let mx=0,my=0,tmx=0,tmy=0,prog=0,vis=true,drag=0,dragV=0,down=false,lx=0;
function size(){const b=cv.getBoundingClientRect();if(!b.width)return;R.setSize(b.width,b.height,false);C.aspect=b.width/b.height;
  const narrow=b.width<700;C.position.set(0,0,narrow?18:17);C.updateProjectionMatrix()}
size();addEventListener('resize',size);
addEventListener('pointermove',e=>{tmx=e.clientX/innerWidth-.5;tmy=e.clientY/innerHeight-.5;if(down){dragV=(e.clientX-lx)*.01;lx=e.clientX}});
const zone=document.getElementById('heroGrab');
if(zone){zone.addEventListener('pointerdown',e=>{down=true;lx=e.clientX;zone.setPointerCapture(e.pointerId)});zone.addEventListener('pointerup',()=>{down=false})}
addEventListener('fl:tone',e=>bristleMat.color.set(e.detail));
const hero=document.getElementById('hero');new IntersectionObserver(([en])=>{vis=en.isIntersecting}).observe(hero);
const clk=new THREE.Clock();let intro=0,tReady=-1;
(function tick(){requestAnimationFrame(tick);if(!vis)return;const t=clk.getElapsedTime();
  if(document.body.classList.contains('ready')){if(tReady<0)tReady=t;intro=Math.min(1,(t-tReady)/1.8)}const ie=1-Math.pow(1-intro,4);
  mx+=(tmx-mx)*.05;my+=(tmy-my)*.05;drag+=dragV;dragV*=.93;
  const hb=hero.getBoundingClientRect();const target=Math.min(1,Math.max(0,-hb.top/(hb.height*.65)));prog+=(target-prog)*.08;
  const open=Math.min(1,prog*1.4);
  cap.position.y=3.3+open*2.6;cap.position.x=open*.5;cap.rotation.z=-open*.32;brush.visible=open>.02;
  G.rotation.y=t*.22+mx*.8+drag;G.rotation.x=.06+my*.25;G.rotation.z=-.2-prog*.25+(1-ie)*.6;
  G.position.y=Math.sin(t*.8)*.12-(1-ie)*6-prog*1.2;G.position.x=prog*1.6;
  pearls.forEach((p,i)=>{const u=p.userData;p.position.set(u.b.x+Math.sin(t*.45+u.ph)*.22+mx*.7*(1+i*.2),u.b.y+Math.cos(t*.6+u.ph)*.28-my*.5+prog*(u.b.y>0?2:-2),u.b.z);p.scale.setScalar(ie)});
  R.render(S,C)})();
}
