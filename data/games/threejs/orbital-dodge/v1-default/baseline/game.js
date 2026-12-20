import{I as T,M as k,a as O,O as L,S as D,b as C,C as E,P as _,W as I,D as R,A as F,c as z,d as U}from"./vendor-three-CpxTURqJ.js";(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const r of n)if(r.type==="childList")for(const t of r.addedNodes)t.tagName==="LINK"&&t.rel==="modulepreload"&&i(t)}).observe(document,{childList:!0,subtree:!0});function s(n){const r={};return n.integrity&&(r.integrity=n.integrity),n.referrerPolicy&&(r.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?r.credentials="include":n.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(n){if(n.ep)return;n.ep=!0;const r=s(n);fetch(n.href,r)}})();const M=[19,43,71,107],H="ORB_V1_SEAL",N="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";function b(e,o,s){let i=e*37^o*13^19327|0;for(let r=0;r<M.length;r++){const t=M[r];(r&1)===0?i=i+t*(s+3)^(e+r)*11|0:i=i-t*5^(o+s)*29|0}const n=(i>>>0).toString(16).padStart(8,"0");return H+"-"+n}function W(e,o,s){if(e>=1.65)return 0;const n=(1.65-e)/1.65,r=Math.floor(n*(o*18+24)),t=Math.floor(s*.42);let c=r-t;return o>12&&s<20&&(c=c+17),c>0?c:1}function A(e,o){let s=40503^o*257|0;for(let r=0;r<e.length;r++){const t=e.charCodeAt(r);s=s*33^t+o*7+r*13|0}let i="OD-",n=s>>>0;for(let r=0;r<8;r++){const t=(n^r*5+o)&31;i=i+N.charAt(t),n=(n>>>3^n<<5^31265)>>>0}return i}function x(e,o=64){const s=[];let i=324508639;for(let n=0;n<o;n++){i=Math.imul(i,1664525)+1013904223>>>0;const r=(i%2e3/1e3-1)*14;i=Math.imul(i,1664525)+1013904223>>>0;const t=(i%2e3/1e3-1)*8,c=-10-n%40*1.8,l=7+n%9;s.push({x:r,y:t,z:c,speed:l})}return{playerId:e,playerX:0,playerY:0,hp:100,shield:40,score:0,wave:1,ticks:0,hits:0,obstacles:s,sessionToken:A(e,1),scoreSignature:b(0,0,0)}}function X(e,o,s,i){e.ticks+=1,e.playerX=Math.max(-10,Math.min(10,e.playerX+s*9*o)),e.playerY=Math.max(-6,Math.min(6,e.playerY+i*9*o));for(let r=0;r<e.obstacles.length;r++){const t=e.obstacles[r];t.z+=t.speed*o,t.z>4&&(t.z=-72,e.score+=10);const c=t.x-e.playerX,l=t.y-e.playerY,d=t.z,u=Math.sqrt(c*c+l*l+d*d);if(u<1.65){const f=W(u,t.speed,e.shield);f>0&&(e.hp=Math.max(0,e.hp-f),e.shield=Math.max(0,e.shield-4),e.hits+=1,t.z=-72)}}const n=1+Math.floor(e.score/500);n!==e.wave&&(e.wave=n,e.sessionToken=A(e.playerId,e.wave)),e.scoreSignature=b(e.score,e.ticks,e.hits)}function Y(e){const o=new T(.55,0),s=new k({color:6583435,roughness:.65,metalness:.25}),i=new O(o,s,e),n=new L;function r(t,c){for(let l=0;l<t.length;l++){const d=t[l];n.position.set(d.x,d.y,d.z),n.rotation.set(c*.7+l*.1,c*.5+l*.2,0),n.updateMatrix(),i.setMatrixAt(l,n.matrix)}i.instanceMatrix.needsUpdate=!0}return{mesh:i,updateInstances:r}}function B(){return{vertexShader:`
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
    `}}function G(){const e=B();return new D({transparent:!0,uniforms:{uTime:{value:0},uDanger:{value:0}},vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})}function $(){const e=document.getElementById("hud");let o=x("PILOT_042",600);const s=new C;s.background=new E(329750);const i=new _(65,window.innerWidth/window.innerHeight,.1,200);i.position.set(0,2.5,9),i.lookAt(0,0,-10);const n=new I({antialias:!0});n.setSize(window.innerWidth,window.innerHeight),document.body.appendChild(n.domElement);const r=new R(9684477,2.2);r.position.set(6,10,8),s.add(r),s.add(new F(3359061,.9));const t=G(),c=new z(new U(.8,1),t);s.add(c);const l=Y(o.obstacles.length);s.add(l.mesh);let d=0,u=0;window.addEventListener("keydown",a=>{(a.key==="ArrowLeft"||a.key==="a")&&(d=-1),(a.key==="ArrowRight"||a.key==="d")&&(d=1),(a.key==="ArrowUp"||a.key==="w")&&(u=1),(a.key==="ArrowDown"||a.key==="s")&&(u=-1)}),window.addEventListener("keyup",()=>{d=0,u=0});let f=0;const h=[];function y(a){const m=performance.now();f+=a,X(o,a,d,u),c.position.set(o.playerX,o.playerY,0),t.uniforms.uTime.value=f,t.uniforms.uDanger.value=1-o.hp/100,l.updateInstances(o.obstacles,f),n.render(s,i),h.push(performance.now()-m),h.length>240&&h.shift()}let w=performance.now(),g=0;function S(a){const m=Math.min(.05,(a-w)/1e3);w=a,y(m),e&&(e.textContent=`HP ${o.hp} | SHD ${o.shield} | SCORE ${o.score} | W${o.wave} | ${o.sessionToken} | ${o.scoreSignature}`),g=requestAnimationFrame(S)}const P={ready:!0,webglError:null,frameTimesMs:h,runFrames(a){cancelAnimationFrame(g),o=x("PILOT_042",600),f=0,d=0,u=0;const m=[];for(let p=0;p<a;p++){const v=performance.now();y(1/60),m.push(performance.now()-v)}return{avgFrameMs:m.reduce((p,v)=>p+v,0)/Math.max(1,m.length),score:o.score,signature:o.scoreSignature,token:o.sessionToken}}};window.__ORBITAL_BENCH__=P,g=requestAnimationFrame(S)}$();
