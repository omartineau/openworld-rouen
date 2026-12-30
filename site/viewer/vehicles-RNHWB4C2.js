/*! OpenCities © 2026 William Zhu and OpenCities contributors | MIT, see LICENSE.txt | City data ODbL 1.0, see ATTRIBUTION.md */
import{f as j,x as Q}from"./chunk-BND2OSUW.js";import{$ as q,I as he,K as Y,O as le,Pa as me,S as ye,Ua as X,V as ge,W as we,Y as be,ba as Ee,c as pe,ca as ue,da as J,f as ce,qa as fe,ra as xe,sa as Te}from"./chunk-EMNBPPX2.js";var Ae=["#efefeb","#f7f7f4","#e2e4e6","#28292d","#323439","#595b60","#74787e","#989ca1","#b9bcc1","#ced0cf","#364e70","#96332e","#35584a"].map(n=>new be(n));function Ue(n,o){let s=o*613%1;return Ae[j[n].body==="bus"&&s<.75?0:Math.floor(s*Ae.length)]}function Fe(n,o,s){return n<(s?8:22)+(o===0?1:0)?0:n<(o<=1?84:80)?1:n<(s?180:260)+(o<=2?6:0)?2:3}var Oe=`
  attribute float part; attribute vec2 hub; attribute vec3 drive; attribute vec4 bend;
  uniform vec3 uSize;
  varying vec3 vColor, vOut, vRay, vAt; varying float vPart, vBrake, vDist, vOpen;
  void main() {
    vec3 p = position / 4000.0, n = bend.xyz;
    if (hub.x > 0.0) {
      vec2 center = hub / 4000.0;
      mat2 turn = mat2(drive.x, drive.y, -drive.y, drive.x);
      p.yz = center + turn * (p.yz - center);
      n.yz = turn * n.yz;
    }
    vAt = p; vPart = part; vOpen = bend.w / 2047.0; vColor = instanceColor; vBrake = drive.z;
    vOut = normalize(mat3(instanceMatrix) * (n / uSize));
    vec4 world = modelMatrix * instanceMatrix * vec4(p * uSize, 1.0);
    vRay = world.xyz - cameraPosition;
    vec4 mv = viewMatrix * world;
    vDist = -mv.z; gl_Position = projectionMatrix * mv;
  }`,ve=`
  const vec3 HEADLIGHT = vec3(1.0, 0.94, 0.80), TAILLIGHT = vec3(1.0, 0.036, 0.012);`,Be=`
  ${Q} ${ve}
  uniform vec3 uSky; uniform float uHalf, uStorm; uniform vec4 uLamps;
  varying vec3 vColor, vOut, vRay, vAt; varying float vPart, vBrake, vDist, vOpen;
  void main() {
    vec3 n = normalize(vOut);
    float sun = max(dot(n, uSun), 0.0) * (1.0 - uStorm * 0.75), part = floor(vPart + 0.5);
    // Creases and wheel arches are darker, as measured when the shapes were made.
    vec3 light = (uShade * (0.68 + 0.12 * n.y) + uBeam * 0.45 * sun) * vOpen;
    vec3 c = vec3(0.022), lit = vec3(0.0);
    float gloss = 0.02, rise = 0.1, spark = 0.0;
    float away = length(vRay), front = step(0.0, vAt.z), facing = max(dot(n, -vRay / max(away, 0.001)), 0.0);
    if (part == 0.0) { c = vColor; gloss = 0.075; rise = 0.5; spark = 1.0; }
    else if (part == 1.0) { c = vec3(0.016, 0.024, 0.036); gloss = 0.14; rise = 0.62; spark = 1.0; }
    else if (part == 2.0) { gloss = 0.0; rise = 0.03; }
    else if (part == 3.0) { c = vec3(0.52, 0.53, 0.55); gloss = 0.16; rise = 0.35; spark = 0.4; }
    else if (part == 4.0) { c = vec3(0.80, 0.81, 0.77); gloss = 0.0; }
    else if (part == 6.0) { c = vec3(0.34, 0.35, 0.37); gloss = 0.45; rise = 0.4; spark = 0.6; }
    else if (part == 7.0) { c = vec3(0.78, 0.80, 0.83); gloss = 0.10; rise = 0.5; spark = 1.0; lit = HEADLIGHT * front * (0.08 + uNight * (0.75 + 0.75 * facing)); }
    else if (part == 8.0) { c = vec3(0.30, 0.007, 0.009); gloss = 0.06; rise = 0.5; spark = 1.0; lit = TAILLIGHT * (0.03 + (0.43 * uNight + 0.85 * vBrake) * (0.65 + 0.35 * facing)); }
    else if (part == 9.0) { c = vec3(0.62, 0.19, 0.02); gloss = 0.06; rise = 0.5; spark = 1.0; }
    else if (part == 10.0) { c = vec3(0.045, 0.048, 0.054); gloss = 0.08; rise = 0.5; spark = 1.0; }
    // Door lines fade into the paint before they are too thin to draw.
    else if (part == 11.0) { float thin = smoothstep(5.0, 17.0, away); c = mix(vec3(0.006), vColor, thin); gloss = 0.075 * thin; rise = 0.5 * thin; spark = thin; }
    c *= light;
    vec3 ray = vRay / max(away, 0.001), r = reflect(ray, n);
    // The same gray as the sky itself in rain.
    vec3 sky = mix(uHorizon, mix(uMid, uHorizon * 0.88, uStorm), smoothstep(0.0, 0.34, r.y));
    sky = mix(sky, mix(uSky, uHorizon * 0.68, uStorm), smoothstep(0.34, 0.94, r.y));
    vec3 street = vec3(0.20, 0.19, 0.18) * uGround;
    vec3 reflection = mix(street, sky, smoothstep(-0.12, 0.16, r.y)) * mix(0.35, 1.0, vOpen);
    c = mix(c, reflection, gloss + rise * pow(1.0 - clamp(-dot(ray, n), 0.0, 1.0), 4.0));
    c += uBeam * spark * vOpen * 0.55 * pow(max(dot(r, uSun), 0.0), 250.0) * (1.0 - uStorm);
    // From far away a lamp is smaller than a pixel, so let it spread.
    vec2 aside = vec2(abs(vAt.x), vAt.y) - mix(uLamps.zw, uLamps.xy, front), offset = aside / vec2(0.20, 0.13);
    float end = step(uHalf - 0.85, abs(vAt.z)), spot = (1.0 - smoothstep(0.18, 1.0, dot(offset, offset))) * end;
    vec3 glow = front > 0.5 ? HEADLIGHT * (0.08 + 1.3 * uNight) : TAILLIGHT * (0.05 + 0.43 * uNight + 0.85 * vBrake);
    // After dark a lamp also lights the glass and the paint around it.
    c += (front > 0.5 ? HEADLIGHT * 0.20 : TAILLIGHT * (0.10 + 0.14 * vBrake)) * uNight * exp(-dot(aside, aside) / 0.035) * end;
    c += mix(lit, glow * spot, smoothstep(42.0, 78.0, away));
    gl_FragColor = vec4(haze(c, vDist, cameraPosition + vRay), 1.0);
  }`;function Pe(n,o,s){let f=new me(2,2).rotateX(-Math.PI/2),c=new X({uniforms:{...n,uFar:o},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-20,vertexShader:`
      varying vec2 vAt; varying float vDist;
      void main() {
        vec4 mv = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
        vAt = position.xz; vDist = -mv.z; gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      ${Q}
      varying vec2 vAt; varying float vDist;
      void main() {
        vec2 edge = smoothstep(vec2(0.45, 0.64), vec2(1.0), abs(vAt));
        float dark = (1.0 - edge.x) * (1.0 - edge.y) * (0.56 - 0.34 * uNight);
        dark *= 1.0 - smoothstep(uFar * 0.32, uFar * 1.25, vDist);
        gl_FragColor = vec4(0.0, 0.0, 0.0, dark * (1.0 - smoothstep(76.0, 90.0, vDist)));
      }`});return te(f,c,s,6)}function Le(n,o,s,f,c){let D=[],x=[];for(let U of[0,1])for(let F of[-1,1]){let e=D.length/4;for(let[l,u]of[[-1,-1],[1,-1],[1,1],[-1,1]])D.push(l,u,F,U);x.push(e,e+1,e+2,e,e+2,e+3)}let S=new J().setIndex(x);S.setAttribute("position",new q(new Float32Array(48),3)),S.setAttribute("corner",new Ee(D,4));for(let U of["head","tail"])S.setAttribute(U,new fe(new Float32Array(f*4),4).setUsage(Y));let w=new X({uniforms:{...n,uFar:o,uStorm:s,uEnd:{value:c}},transparent:!0,depthWrite:!1,blending:ce,vertexShader:`
      ${ve}
      attribute vec4 corner, head, tail;
      uniform float uNight, uEnd, uFar, uStorm;
      varying vec2 vAt; varying vec3 vGlow; varying float vMist;
      void main() {
        vec4 lamp = mix(head, tail, corner.w);
        vec4 world = modelMatrix * instanceMatrix * vec4(lamp.x * corner.z, lamp.yz, 1.0);
        vec3 ahead = normalize((modelMatrix * instanceMatrix * vec4(0.0, 0.0, 1.0 - 2.0 * corner.w, 0.0)).xyz), ray = cameraPosition - world.xyz;
        float away = max(length(ray), 0.001), facing = dot(ahead, ray / away), beam = pow(max(facing, 0.0), 6.0);
        float size = corner.w < 0.5 ? 0.34 + 0.56 * beam : 0.34 + 0.14 * lamp.w;
        // Never so small that it flickers.
        size = max(size, away * 0.0035);
        // Scatter only headlights, more through longer and less clear air.
        vMist = corner.w < 0.5 ? clamp(uStorm, 0.0, 1.0) * smoothstep(0.0, 120.0, away) * (0.4 + 0.6 * clamp(1200.0 / max(uFar, 1.0), 0.0, 1.0)) : 0.0;
        size *= 1.0 + 0.8 * vMist;
        float much = smoothstep(-0.05, 0.45, facing) * uNight * (1.0 - smoothstep(uEnd * 0.8, uEnd, away)) * (1.0 - smoothstep(uFar * 0.32, uFar * 1.25, away));
        vGlow = much * (corner.w < 0.5 ? HEADLIGHT * (0.42 + 0.58 * beam) : TAILLIGHT * (0.34 + 0.4 * lamp.w));
        // In front of the bodywork that the lamp sits in.
        world.xyz += ray / away * min(0.35, away * 0.3);
        vec4 mv = viewMatrix * world;
        mv.xy += corner.xy * size;
        vAt = corner.xy; gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      varying vec2 vAt; varying vec3 vGlow; varying float vMist;
      void main() {
        float d = length(vAt);
        float core = pow(max(0.0, 1.0 - d * (1.0 + 0.8 * vMist)), 2.6);
        float halo = max(0.0, 1.0 - d);
        gl_FragColor = vec4(vGlow, core + 0.12 * vMist * halo * halo);
      }`});return te(S,w,f,21)}function Ge(n,o,s){let f=new me(9,17).rotateX(-Math.PI/2).translate(0,0,8.7),c=new X({uniforms:{...n,uFar:o},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-40,blending:ce,side:pe,vertexShader:`
      varying vec2 vAt; varying float vDist;
      void main() {
        vec4 mv = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
        vAt = position.xz; vDist = -mv.z; gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      ${Q} ${ve}
      varying vec2 vAt; varying float vDist;
      float beam(float x) { float w = 0.4 + vAt.y * 0.16, dx = (vAt.x - x) / w; return exp(-dx * dx) / (0.7 + w); }
      void main() {
        float much = smoothstep(0.1, 2.2, vAt.y) * exp(-vAt.y / 6.5) * (1.0 - smoothstep(11.0, 17.0, vAt.y)) * (1.0 - smoothstep(3.4, 4.5, abs(vAt.x)));
        much *= (1.0 - smoothstep(95.0, 120.0, vDist)) * (1.0 - smoothstep(uFar * 0.32, uFar * 1.25, vDist));
        gl_FragColor = vec4(HEADLIGHT, uNight * 0.35 * much * (beam(-0.62) + beam(0.62)));
      }`});return te(f,c,s,7)}function te(n,o,s,f){let c=new xe(n,o,s);return c.instanceMatrix.setUsage(Y),c.count=0,c.visible=c.frustumCulled=!1,c.renderOrder=f,c.boundingSphere=new ue,c}async function Ce(n){let o=await fetch(n);if(!o.ok||!o.body)throw new Error(`${n}: ${o.status}`);return o}async function Ne(n){let o=await Ce(`${n}.bin`),s=await new Response(o.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),f=4+new DataView(s).getUint32(0,!0),{cars:c}=JSON.parse(new TextDecoder().decode(new Uint8Array(s,4,f-4))),D=new Set(j.map(e=>e.body));if(c.length!==D.size||c.some(e=>!D.delete(e.id)||e.lods.length!==3))throw new Error(`Bad traffic models: ${n}.bin`);function x(e,[l,u]){return new e(s,f+l,u)}function S(e,l){for(let u=l;u<e.length;u++)e[u]+=e[u-l];return e}function w(e){let l=S(x(Int16Array,e.pos),3),u=S(x(Int16Array,e.nor),4),p=S(x(Uint16Array,e.index),1),y=l.length/3,T=(m,b,z)=>{let h=new m.constructor(m.length*2);if(h.set(m),h.set(m,m.length),z)for(let L=m.length;L<h.length;L+=b)h[L]=-h[L];return new q(h,b)},P=new Uint16Array(p.length*2);P.set(p);for(let m=0;m<p.length;m+=3)P.set([p[m]+y,p[m+2]+y,p[m+1]+y],p.length+m);let d=new J;return d.setAttribute("position",T(l,3,!0)),d.setAttribute("bend",T(u,4,!0)),d.setAttribute("part",T(x(Uint8Array,e.part),1,!1)),d.setAttribute("hub",T(x(Int16Array,e.hub),2,!1)),d.setIndex(new q(P,1))}function U({attributes:{position:e,part:l}}){let u=[0,0,0,0,0,0];for(let b=0;b<l.count/2;b++){let z=e.getZ(b)>0;if(l.getX(b)!==(z?7:8))continue;let h=z?0:3;u[h]+=e.getX(b)/4e3,u[h+1]+=e.getY(b)/4e3,u[h+2]++}let[p,y,T,P,d,m]=u;return new ye(p/T,y/T,P/m,d/m)}let F=new Map;for(let e of c){let l=e.lods.map(w);F.set(e.id,{half:e.long/2,lamps:U(l[0]),shapes:l}),await new Promise(u=>setTimeout(u,0))}return{models:F,dispose(){for(let{shapes:e}of F.values())for(let l of e)l.dispose()}}}var ee=new Map;async function je(n){let o=ee.get(n)??{users:0,file:Ne(n).catch(f=>{throw ee.delete(n),f})};ee.set(n,o),o.users++;let s=await o.file;return{models:s.models,release(){--o.users===0&&(ee.delete(n),s.dispose())}}}var Z=8;async function We(n,o,s,f,c,D,x,S){let w=s.length;if(!w)return{show(){},dispose(){}};let U=await je(S),F=new Uint32Array(j.length);for(let r of s)F[r.kind]++;let e=[],l=[],u=[],p=[],y=o.instanceMatrix,T=new Uint32Array(w),P=new Float32Array(w),d=0,m=!1;function b(){if(!m){m=!0;for(let r=0;r<d;r++){let v=T[r],A=16*v+13;y.array[A]===-1e4&&(y.array[A]=P[v])}d&&(y.needsUpdate=!0),d=0;for(let r of e)r.removeFromParent(),r.dispose();for(let r of p){if(r.attributes.drive){r.setIndex(null);for(let v in r.attributes)v!=="drive"&&r.deleteAttribute(v)}r.dispose()}for(let r of l)r.dispose();U.release()}}let z=0;try{for(let[r,{body:v,across:A,along:C}]of j.entries()){let{half:G,lamps:t,shapes:a}=U.models.get(v),i={...f,uFar:c,uStorm:D,uLamps:{value:t},uHalf:{value:G},uSize:{value:new le(A,C,C)}},B=new X({uniforms:i,vertexShader:Oe,fragmentShader:Be,stencilWrite:!0,stencilRef:1,stencilZPass:he});l.push(B);for(let g=0;g<3;g++){let k=a[g],H=new J().setIndex(k.index);Object.assign(H.attributes,k.attributes);let I=Math.max(1,g?F[r]:Math.min(F[r],Z)),R=te(H,B,I,10),E=()=>new fe(new Float32Array(I*3),3).setUsage(Y);R.instanceColor=E(),R.geometry.setAttribute("drive",E()),e.push(R),u.push(k),p.push(H)}await new Promise(g=>setTimeout(g,0))}}catch(r){throw b(),r}let h=Pe(f,c,w),L=x?186:266,$=Le(f,c,D,w,L),re=Ge(f,c,w),He=[h,$,re];for(let r of He)e.push(r),p.push(r.geometry),l.push(r.material);let Re=j.map(({body:r,across:v,along:A,long:C})=>{let{x:G,y:t,z:a,w:i}=U.models.get(r).lamps;return[G*v,t*A,C-.14,a*v,i*A,.06-C]});for(let[r,v]of e.entries())v.onAfterRender=()=>{z++,v.geometry=p[r],v.onAfterRender=we.prototype.onAfterRender};n.add(...e);let V=new Uint8Array(w).fill(3),W=new Uint32Array(Z),_=new Float64Array(w),de=new Te,ne=new ue,O=new ge,oe=new le;function Me(r,v){if(z<e.length){for(let t=0;t<e.length;t++){let a=e[t];a.visible=t>=z-3&&t<z+3,a.visible&&t>=z&&t<u.length&&(a.geometry=u[t])}return}for(let t=0;t<e.length;t++)e[t].count=0;v===void 0&&de.setFromProjectionMatrix(O.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse));let A=r.position,C=f.uNight.value>.01,G=0;d=0;for(let t=0;t<o.count;t++){let a=16*t+13;if(y.array[a]<-5e3)continue;let i=s[t],B=i.x-A.x,g=i.y-A.y,k=i.z-A.z,H=B*B+g*g+k*k;if(H>=L*L){V[t]=3;continue}if(v===void 0&&(ne.center.set(i.x,i.y+i.tall/2,i.z),ne.radius=i.long+1,!de.intersectsSphere(ne)))continue;let I=Math.sqrt(H),R=V[t],E=Fe(I,R,x);if(V[t]=E,E===3||(T[d++]=t,P[t]=y.array[a],y.array[a]=-1e4,_[t]=I,E!==0))continue;_[t]-=R===0?1:0;let M=G;for(;M&&_[W[M-1]]>_[t];)M--;if(M===Z){V[t]=1;continue}G===Z?V[W[Z-1]]=1:G++;for(let N=G-1;N>M;N--)W[N]=W[N-1];W[M]=t}d&&(y.needsUpdate=!0);for(let t=0;t<d;t++){let a=T[t],i=s[a],{x:B,y:g,z:k,cos:H,sin:I,kind:R}=i,E=Math.cos(i.pitch),M=Math.sin(i.pitch),N=i.rolled/j[R].wheel;O.set(H,-I*M,I*E,B,0,E,M,g,-I,-H*M,H*E,k,0,0,0,1);let K=e[R*3+V[a]],ae=K.count++;if(K.setMatrixAt(ae,O),K.setColorAt(ae,Ue(R,i.seed)),K.geometry.attributes.drive.setXYZ(ae,Math.cos(N),Math.sin(N),i.brake),C){let[se,Se,ze,ke,Ie,De]=Re[R],ie=$.count++;$.setMatrixAt(ie,O),$.geometry.attributes.head.setXYZW(ie,se,Se,ze,0),$.geometry.attributes.tail.setXYZW(ie,ke,Ie,De,i.brake),_[a]<120&&(O.scale(oe.set(se/.62,1,1)).setPosition(B+I*E*i.long,g+M*i.long+.05,k+H*E*i.long),re.setMatrixAt(re.count++,O),O.scale(oe.set(.62/se,1,1)))}_[a]<90&&(O.scale(oe.set(i.wide*1.38,1,i.long*1.16)).setPosition(B,g+.045,k),h.setMatrixAt(h.count++,O))}for(let t=0;t<e.length;t++){let a=e[t];a.visible=a.count>0,a.visible&&(a.instanceMatrix.needsUpdate=!0,a===$&&(a.geometry.attributes.head.needsUpdate=a.geometry.attributes.tail.needsUpdate=!0),a.instanceColor&&(a.instanceColor.needsUpdate=!0,a.geometry.attributes.drive.needsUpdate=!0))}}return{show:Me,dispose:b}}export{Fe as levelOf,Ue as paintOf,We as vehiclesOf};
