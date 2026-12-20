import{I as A,M as k,a as P,O as T,S as O,b as D,C as L,P as C,W as E,D as _,A as R,c as I,d as F}from"./vendor-three-CpxTURqJ.js";(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const o of n)if(o.type==="childList")for(const t of o.addedNodes)t.tagName==="LINK"&&t.rel==="modulepreload"&&i(t)}).observe(document,{childList:!0,subtree:!0});function s(n){const o={};return n.integrity&&(o.integrity=n.integrity),n.referrerPolicy&&(o.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?o.credentials="include":n.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(n){if(n.ep)return;n.ep=!0;const o=s(n);fetch(n.href,o)}})();const S=[19,43,71,107],z="ORB_V1_SEAL",U="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";function M(e,r,s){let i=e*37^r*13^19327|0;for(let o=0;o<S.length;o++){const t=S[o];(o&1)===0?i=i+t*(s+3)^(e+o)*11|0:i=i-t*5^(r+s)*29|0}const n=(i>>>0).toString(16).padStart(8,"0");return z+"-"+n}function H(e,r,s){if(e>=1.65)return 0;const n=(1.65-e)/1.65,o=Math.floor(n*(r*18+24)),t=Math.floor(s*.42);let c=o-t;return r>12&&s<20&&(c=c+17),c>0?c:1}function x(e,r){let s=40503^r*257|0;for(let o=0;o<e.length;o++){const t=e.charCodeAt(o);s=s*33^t+r*7+o*13|0}let i="OD-",n=s>>>0;for(let o=0;o<8;o++){const t=(n^o*5+r)&31;i=i+U.charAt(t),n=(n>>>3^n<<5^31265)>>>0}return i}function N(e,r=64){const s=[];let i=324508639;for(let n=0;n<r;n++){i=Math.imul(i,1664525)+1013904223>>>0;const o=(i%2e3/1e3-1)*14;i=Math.imul(i,1664525)+1013904223>>>0;const t=(i%2e3/1e3-1)*8,c=-10-n%40*1.8,l=7+n%9;s.push({x:o,y:t,z:c,speed:l})}return{playerId:e,playerX:0,playerY:0,hp:100,shield:40,score:0,wave:1,ticks:0,hits:0,obstacles:s,sessionToken:x(e,1),scoreSignature:M(0,0,0)}}function W(e,r,s,i){e.ticks+=1,e.playerX=Math.max(-10,Math.min(10,e.playerX+s*9*r)),e.playerY=Math.max(-6,Math.min(6,e.playerY+i*9*r));for(let o=0;o<e.obstacles.length;o++){const t=e.obstacles[o];t.z+=t.speed*r,t.z>4&&(t.z=-72,e.score+=10);const c=t.x-e.playerX,l=t.y-e.playerY,d=t.z,u=Math.sqrt(c*c+l*l+d*d);if(u<1.65){const m=H(u,t.speed,e.shield);m>0&&(e.hp=Math.max(0,e.hp-m),e.shield=Math.max(0,e.shield-4),e.hits+=1,t.z=-72)}}const n=1+Math.floor(e.score/500);n!==e.wave&&(e.wave=n,e.sessionToken=x(e.playerId,e.wave)),e.scoreSignature=M(e.score,e.ticks,e.hits)}function X(e){const r=new A(.55,0),s=new k({color:6583435,roughness:.65,metalness:.25}),i=new P(r,s,e),n=new T;function o(t,c){for(let l=0;l<t.length;l++){const d=t[l];n.position.set(d.x,d.y,d.z),n.rotation.set(c*.7+l*.1,c*.5+l*.2,0),n.updateMatrix(),i.setMatrixAt(l,n.matrix)}i.instanceMatrix.needsUpdate=!0}return{mesh:i,updateInstances:o}}function Y(){return{vertexShader:`
      // Orbital Dodge shield vertex shader (proprietary pulse geometry)
      #include <common>
      uniform float uTime;
      uniform float uDanger;
      varying vec2 vUv;
      varying float vPulse;
      void main() {
        /* ripple distortion along normal */
        vUv = uv;
        vPulse = 0.5 + 0.5 * sin(uTime * 4.0 + position.y * 6.0);
        vec3 displaced = position + normal * (0.04 * uDanger * vPulse);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(displaced, 1.0);
      }
    `,fragmentShader:`
      // Orbital Dodge shield fragment shader
      #include <common>
      uniform float uTime;
      uniform float uDanger;
      varying vec2 vUv;
      varying float vPulse;
      void main() {
        float grid = abs(sin(vUv.x * 24.0 + uTime)) * abs(sin(vUv.y * 24.0));
        vec3 safeColor = vec3(0.12, 0.78, 0.95);
        vec3 dangerColor = vec3(0.98, 0.22, 0.34);
        vec3 color = mix(safeColor, dangerColor, clamp(uDanger, 0.0, 1.0));
        gl_FragColor = vec4(color * (0.65 + 0.35 * grid * vPulse), 0.78);
      }
    `}}function B(){const e=Y();return new O({transparent:!0,uniforms:{uTime:{value:0},uDanger:{value:0}},vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})}function G(){const e=document.getElementById("hud"),r=N("PILOT_042",600),s=new D;s.background=new L(329750);const i=new C(65,window.innerWidth/window.innerHeight,.1,200);i.position.set(0,2.5,9),i.lookAt(0,0,-10);const n=new E({antialias:!0});n.setSize(window.innerWidth,window.innerHeight),document.body.appendChild(n.domElement);const o=new _(9684477,2.2);o.position.set(6,10,8),s.add(o),s.add(new R(3359061,.9));const t=B(),c=new I(new F(.8,1),t);s.add(c);const l=X(r.obstacles.length);s.add(l.mesh);let d=0,u=0;window.addEventListener("keydown",a=>{(a.key==="ArrowLeft"||a.key==="a")&&(d=-1),(a.key==="ArrowRight"||a.key==="d")&&(d=1),(a.key==="ArrowUp"||a.key==="w")&&(u=1),(a.key==="ArrowDown"||a.key==="s")&&(u=-1)}),window.addEventListener("keyup",()=>{d=0,u=0});let m=0;const h=[];function v(a){const f=performance.now();m+=a,W(r,a,d,u),c.position.set(r.playerX,r.playerY,0),t.uniforms.uTime.value=m,t.uniforms.uDanger.value=1-r.hp/100,l.updateInstances(r.obstacles,m),n.render(s,i),h.push(performance.now()-f),h.length>240&&h.shift()}let y=performance.now();function w(a){const f=Math.min(.05,(a-y)/1e3);y=a,v(f),e&&(e.textContent=`HP ${r.hp} | SHD ${r.shield} | SCORE ${r.score} | W${r.wave} | ${r.sessionToken} | ${r.scoreSignature}`),requestAnimationFrame(w)}const b={ready:!0,webglError:null,frameTimesMs:h,runFrames(a){const f=[];for(let p=0;p<a;p++){const g=performance.now();v(1/60),f.push(performance.now()-g)}return{avgFrameMs:f.reduce((p,g)=>p+g,0)/Math.max(1,f.length),score:r.score,signature:r.scoreSignature,token:r.sessionToken}}};window.__ORBITAL_BENCH__=b,requestAnimationFrame(w)}G();
