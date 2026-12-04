/* Flowing satin background shader (raw WebGL, no dependencies) */
(function(){
var FS=[
'precision highp float;uniform vec2 R;uniform float T;uniform vec2 M;uniform vec3 A;uniform vec3 B;uniform vec3 C;uniform vec3 D;',
'float h(vec2 p){float t=T*.07;',
' float a=sin(p.x*1.6+sin(p.y*1.1+t*2.)*1.7+t*1.3);',
' float b=sin(p.y*2.4+sin(p.x*1.4-t*1.6)*1.4-t);',
' float c=sin((p.x*.7+p.y)*3.3+sin(p.x*2.1+t)*.8+t*.8);',
' return a*.55+b*.3+c*.15;}',
'void main(){vec2 uv=gl_FragCoord.xy/R;vec2 p=uv*vec2(R.x/R.y,1.)*1.35;p+=(M-.5)*.18;',
' float e=.004;float v=h(p);float dx=(h(p+vec2(e,0.))-v)/e;float dy=(h(p+vec2(0.,e))-v)/e;',
' vec3 n=normalize(vec3(-dx*.16,-dy*.16,1.));vec3 L=normalize(vec3(-.45,.55,.7));',
' float dif=clamp(dot(n,L),0.,1.);vec3 H=normalize(L+vec3(0.,0.,1.));float sp=pow(clamp(dot(n,H),0.,1.),46.);float rim=pow(1.-n.z,1.4);',
' vec3 col=mix(B,A,smoothstep(-.9,.9,v));col=mix(col,C,smoothstep(.2,1.,uv.x*.6+uv.y*.2+v*.25)*.55);',
' col*=.78+.32*dif;col+=sp*.42*D;col=mix(col,D,rim*.35);',
' float g=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);col+=(g-.5)*.025;',
' gl_FragColor=vec4(col,1.);}'].join('\n');
var VS='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
function hex(h){var n=parseInt(h.slice(1),16);return[(n>>16)/255,((n>>8)&255)/255,(n&255)/255]}
window.Silk=function(cv,pal,opt){opt=opt||{};var gl=cv.getContext('webgl',{antialias:false,alpha:false,premultipliedAlpha:false});if(!gl)return null;
 function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o}
 var pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);gl.useProgram(pr);
 var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 var loc=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
 var U={};['R','T','M','A','B','C','D'].forEach(function(k){U[k]=gl.getUniformLocation(pr,k)});
 ['A','B','C','D'].forEach(function(k,i){gl.uniform3fv(U[k],hex(pal[i]))});
 var scale=opt.scale||.6,mx=.5,my=.5,tx=.5,ty=.5,vis=true,t0=performance.now(),speed=opt.speed||1;
 function size(){var r=cv.getBoundingClientRect();cv.width=Math.max(2,Math.round(r.width*scale));cv.height=Math.max(2,Math.round(r.height*scale));gl.viewport(0,0,cv.width,cv.height);gl.uniform2f(U.R,cv.width,cv.height)}
 size();addEventListener('resize',size);
 addEventListener('pointermove',function(e){tx=e.clientX/innerWidth;ty=1-e.clientY/innerHeight});
 if('IntersectionObserver' in window)new IntersectionObserver(function(es){vis=es[0].isIntersecting}).observe(cv);
 var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 (function loop(){requestAnimationFrame(loop);if(!vis)return;mx+=(tx-mx)*.03;my+=(ty-my)*.03;
  gl.uniform1f(U.T,reduce?20:(performance.now()-t0)/1000*speed+(opt.offset||0));gl.uniform2f(U.M,mx,my);gl.drawArrays(gl.TRIANGLES,0,3)})();
 return {size:size}};
})();
