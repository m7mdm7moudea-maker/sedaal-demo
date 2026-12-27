import{r as w,j as z}from"./app-Cs4hdgfz.js";import{s as L}from"./gl-PF0xmZrS.js";const y={morning:{map:"/sedaal-demo/media/atelier/breeze-morning.png",tall:[62,74,760,949]},asr:{map:"/sedaal-demo/media/atelier/breeze-asr.png",tall:[100,75,760,949]},night:{map:"/sedaal-demo/media/atelier/breeze-night.png",tall:[68,0,820,1024]}},A=[0,0,1536,1024],F=`uniform sampler2D photo,map;uniform vec4 cut;uniform float t,wind;
vec3 at(vec2 q){return q.x<1.?texture2D(map,q).rgb:vec3(0.);}
void main(){
    vec2 p=cut.xy+v*cut.zw;
    vec3 m=at(p/1024.);
    float a=p.x*.021+p.y*.013-t*1.9,b=p.x*.011-p.y*.019-t*1.15;
    float cloth=m.r*wind*(8.*sin(a)+6.*sin(b)+7.);
    float air=m.g*(3.6*sin(p.y*.011+p.x*.006-t*.95)+2.*sin(p.y*.023-t*1.7))*(.55+.45*wind)*smoothstep(0.,.03,v.x);
    float lean=p.x<230.?m.b*(1.3*sin(t*.8)+.7*sin(t*1.7+1.))*(.4+.6*wind):0.;
    vec2 q=p-vec2(cloth+air+lean,m.r*wind*2.5*sin(b));
    vec3 c=texture2D(photo,(q-cut.xy)/cut.zw).rgb;
    float bend=.085*cos(a)+.05*cos(b);
    float fold=at(q/1024.).b*m.r*wind*(bend>0.?bend*.4:bend);
    gl_FragColor=vec4(c*(1.+fold+m.g*.045*sin(t*.7+p.x*.01)),1.);
}`;function I(n){const o=(e,t)=>n>e&&n<e+t?Math.sin((n-e)/t*Math.PI)**2:0,s=n>7?Math.sin((n-7)/10*Math.PI)**6:0;return Math.min(1,n/1.5)*(.42+.95*o(.4,5)+.45*s)}function W({time:n,pace:o}){const s=w.useRef(null);return w.useEffect(()=>{var x;const e=s.current,t=(x=e==null?void 0:e.parentElement)==null?void 0:x.querySelector("img");if(!e||!t||matchMedia("(prefers-reduced-motion: reduce)").matches)return;const a=L(e,F,{alpha:!1});if(!a)return;const{gl:c}=a,[E,q,M]=["t","wind","cut"].map(a.uniform);let l=0,u=0,d=0,h=!0,p=!1;const v=i=>{l=requestAnimationFrame(v),!(i-u<30)&&(d+=Math.min(i-u,100)/1e3/o,u=i,c.uniform1f(E,d),c.uniform1f(q,I(d)),a.draw(),e.style.opacity="1")},r=()=>{cancelAnimationFrame(l),p&&h&&!document.hidden&&(l=requestAnimationFrame(v))},f=()=>{c.isContextLost()||(a.size(t.naturalWidth,t.naturalHeight),c.uniform4fv(M,t.naturalWidth>t.naturalHeight?A:y[n].tall),a.texture(0,"photo",t),p=!0,r())},b=()=>{p=!1,e.style.opacity="0",r()},m=new Image;m.onload=()=>{a.texture(1,"map",m),t.addEventListener("load",f),t.complete&&t.naturalWidth&&f()},m.src=y[n].map;const g=new IntersectionObserver(([i])=>{h=i.isIntersecting,r()});return g.observe(e),document.addEventListener("visibilitychange",r),e.addEventListener("webglcontextlost",b),()=>{cancelAnimationFrame(l),g.disconnect(),m.onload=null,t.removeEventListener("load",f),document.removeEventListener("visibilitychange",r),e.removeEventListener("webglcontextlost",b)}},[n,o]),z.jsx("canvas",{ref:s,"aria-hidden":"true",className:"atelier-breeze"})}export{W as Breeze};
