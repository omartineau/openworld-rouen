/*! OpenCities © 2026 William Zhu and OpenCities contributors | MIT, see LICENSE.txt | City data ODbL 1.0, see ATTRIBUTION.md */
import{a as z,f as E}from"./chunk-YGFW2DB5.js";import{a as Le}from"./chunk-BFM6B3JV.js";import{y as N}from"./chunk-KNGOFBCX.js";import"./chunk-3KNPK7QM.js";import"./chunk-BND2OSUW.js";import{$ as ie,La as U,M as ae,O as se,Ua as j,X as ke,Y as Te,_ as Re,ba as q,ca as Fe,da as le,f as He,fa as G,la as Se,nb as Ae,oa as Pe,ob as ze,ya as ce}from"./chunk-EMNBPPX2.js";var Be="#ffb45c",Ie="#ff9a2e",ue="#e8f0ff",Ge="#9fd0ff",W="#ff2a22",fe="#1fe05a",Ve="#2f6bff",Ue="#a64dff",je="#ff4fa8",me={warm:[Be],gold:[Ie],white:[ue],blue:[Ve],red:[W],green:[fe],purple:[Ue],ice:[Ge,ue],candy:[W,ue],holly:[W,fe],multi:[W,fe,Ve,Ie,je,Be]},S=Object.keys(me),$=6,Ne=[["warm",.34],["multi",.25],["white",.12],["holly",.08],["ice",.07],["candy",.05],["blue",.05],["purple",.02],["green",.02]],qe=M=>{let I=0;for(let[R,K]of Ne)if((I+=K)>M)return R;return"warm"},Ke=9,We=`
  attribute vec3 aFrom; attribute vec3 aTo; attribute vec3 aHow;
  uniform vec2 uView; uniform float uFar;
  varying vec2 vAt; varying float vLong; flat varying vec3 vHow; varying float vPx; varying float vFade; varying float vSize;
  void main() {
    vec4 a = modelViewMatrix * vec4(aFrom, 1.0), b = modelViewMatrix * vec4(aTo, 1.0);
    vec4 p = projectionMatrix * a, q = projectionMatrix * b;
    float t = position.x * 0.5 + 0.5, far = max(1.0, -mix(a.z, b.z, t));
    vLong = distance(aFrom, aTo); vHow = aHow;
    // Behind the eye there is nothing to draw.
    if (a.z > -0.3 || b.z > -0.3) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
    vec2 along = (q.xy / q.w - p.xy / p.w) * uView; along = length(along) > 0.001 ? normalize(along) : vec2(1.0, 0.0);
    // A bulb and its glow are small beside someone, larger from the air, and never thinner than two pixels.
    float meter = projectionMatrix[1][1] * uView.y / far, wide; vSize = mix(0.055, 0.27, smoothstep(5.0, 110.0, far)); wide = max(vSize * meter, 1.35);
    vPx = 1.0 / meter;
    vec4 at = mix(p, q, t);
    vec2 side = vec2(-along.y, along.x) * position.y * wide + along * position.x * wide;
    at.xy += side / uView * at.w;
    at.z -= 0.00004 * at.w;
    vAt = vec2(t * vLong + position.x * wide / meter, position.y);
    // Farther than its own width can show, a string is drawn too wide, so it gives less light. Otherwise thousands of them add up to a white band at the horizon.
    // Seen from low down, rows and rows of them stand behind each other.
    float steep = abs(cameraPosition.y - aFrom.y) / far, stack = mix(1.0, mix(0.16, 1.0, smoothstep(0.06, 0.42, steep)), smoothstep(700.0, 2400.0, far));
    vFade = (1.0 - smoothstep(uFar * 0.7, uFar * 1.9, far)) * stack * mix(0.40 * exp(-far / 1500.0) + 0.045, 1.0, clamp(vSize * meter / wide * 1.15, 0.0, 1.0));
    gl_Position = at;
  }
`,he=`
  uniform sampler2D uHues;
  vec3 hue(float kind, float i) { return texture2D(uHues, vec2((mod(i, 6.0) + 0.5) / 6.0, (kind + 0.5) / ${S.length}.0)).rgb; }
  float spark(float n) { return fract(sin(n * 12.9898 + 4.1) * 43758.5453); }
`,$e=`
  ${he}
  uniform float uFestive; uniform float uTime;
  varying vec2 vAt; varying float vLong; flat varying vec3 vHow; varying float vPx; varying float vFade; varying float vSize;
  void main() {
    float step0 = vHow.y, i = floor(vAt.x / step0), one = i + vHow.z, x = (fract(vAt.x / step0) - 0.5) * step0;
    // From far away single bulbs run together into a line.
    float near = 1.0 - smoothstep(step0 * 0.22, step0 * 0.6, vPx), wire = exp(-vAt.y * vAt.y * 3.0);
    vec3 color = hue(vHow.x, one), all = (hue(vHow.x, one * 0.5) + hue(vHow.x, one + 1.0) + hue(vHow.x, one + 2.0)) / 3.0;
    all = mix(all, color, 0.8);
    float d = length(vec2(x / max(vSize, vPx * 1.35), vAt.y)), glow = exp(-d * d * 5.5), core = smoothstep(0.42, 0.12, d), thread = near * smoothstep(0.16, 0.0, abs(vAt.y)) * smoothstep(0.03, 0.012, vPx) * 0.05;
    float blink = 0.80 + 0.20 * sin(uTime * (1.2 + 2.0 * spark(one)) + spark(one + 3.0) * 40.0);
    vec3 c = mix(all * wire * 0.9, (color * glow * 1.9 + (color * 0.55 + 0.45) * core * 1.15) * blink, near);
    gl_FragColor = vec4((c + thread) * uFestive * vFade, 1.0);
  }
`,Je=`
  attribute vec3 aLook;
  uniform float uScale; uniform float uFar; uniform float uDusk; varying float vMuch; flat varying vec2 vKind;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0); float d = max(1.0, -mv.z);
    vKind = aLook.xy; vMuch = (1.0 - smoothstep(uFar * 0.6, uFar * 1.8, d)) * smoothstep(4.0, 30.0, d) * mix(0.06, 1.0, exp(-d / 1000.0));
    gl_PointSize = clamp(aLook.z * uScale / d, 0.0, 420.0);
    gl_Position = projectionMatrix * mv; gl_Position.z -= 0.0004 * gl_Position.w;
  }
`,Qe=`
  ${he}
  uniform float uFestive; varying float vMuch; flat varying vec2 vKind;
  void main() {
    vec2 p = gl_PointCoord - 0.5; float d = length(p) * 2.0, r = length(vec2(p.x, p.y * 1.5)) * 2.0;
    vec3 c = hue(vKind.x, floor(vKind.y * 6.0));
    gl_FragColor = vec4(c * pow(max(0.0, 1.0 - r), 1.7) * 0.34 * uFestive * vMuch, 1.0);
  }
`,Xe=`
  attribute vec3 aLook;
  uniform float uScale; uniform float uFar; varying float vMuch; flat varying vec3 vLook; varying float vPx;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0); float d = max(1.0, -mv.z), px = aLook.z * uScale / d;
    vLook = aLook; vPx = px; vMuch = 1.0 - smoothstep(uFar * 0.35, uFar, d);
    gl_PointSize = clamp(px, 2.5, 300.0);
    gl_Position = projectionMatrix * mv;
  }
`,Ye=`
  ${he}
  uniform float uFestive; uniform float uTime; varying float vMuch; flat varying vec3 vLook; varying float vPx;
  void main() {
    vec2 p = (gl_PointCoord - 0.5) * 2.0; float r = length(p), glow = pow(max(0.0, 1.0 - r), 2.0) * 0.45, line = 0.0;
    if (vPx > 9.0) {
      float turn = 1.0471976, a = atan(p.y, p.x) + 0.5235988, k = mod(a, turn) - turn * 0.5; vec2 q = vec2(cos(k), sin(k)) * r; q.y = abs(q.y);
      float w = max(0.035, 1.6 / vPx);
      line = smoothstep(w, w * 0.4, q.y) * step(q.x, 0.86);
      for (int i = 0; i < 3; i++) { float at = 0.28 + 0.2 * float(i), len = 0.26 - 0.05 * float(i); vec2 b = q - vec2(at, 0.0); float along = dot(b, vec2(0.5, 0.866)), off = abs(dot(b, vec2(-0.866, 0.5))); line = max(line, smoothstep(w, w * 0.4, off) * step(0.0, along) * step(along, len)); }
    } else glow = pow(max(0.0, 1.0 - r), 1.2) * 0.9;
    vec3 c = hue(vLook.x, vLook.y);
    gl_FragColor = vec4((c * glow + (c * 0.5 + 0.5) * line) * uFestive * vMuch * (0.86 + 0.14 * sin(uTime * 1.7 + vLook.y * 9.0)), 1.0);
  }
`;function nt(M,I,R,K,V){let F=new ke,L=[],de={value:new ae(1,1)},J=Le(!0);F.visible=!1;let ve=new Uint8Array(S.length*$*4);S.forEach((o,l)=>{for(let m=0;m<$;m++){let u=new Te(me[o][m%me[o].length]);ve.set([u.r*255,u.g*255,u.b*255,255],(l*$+m)*4)}});let Q=new Pe(ve,$,S.length);Q.needsUpdate=!0,L.push(Q);let X={...K,uView:de,uHues:{value:Q}},Y={transparent:!0,depthWrite:!1,blending:He},pe=new j({...Y,uniforms:X,vertexShader:We,fragmentShader:$e}),ge=new j({...Y,uniforms:X,vertexShader:Je,fragmentShader:Qe}),we=new j({...Y,uniforms:X,vertexShader:Xe,fragmentShader:Ye});L.push(pe,ge,we);let Oe=new ie(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3),Ce=new ie(new Uint16Array([0,1,2,0,2,3]),1),be=()=>({strings:[],glows:[],looks:[],box:new Re}),Z=new se,P=be(),H=(o,l,m,u,a=0)=>{P.strings.push(...o,...l,S.indexOf(m),u,a),P.box.expandByPoint(Z.set(...o)).expandByPoint(Z.set(...l))},B=(o,l,m,u,a,s=0)=>{P.glows.push(o,l,m),P.looks.push(S.indexOf(u),s,a),P.box.expandByPoint(Z.set(o,l,m))},ee=()=>{let o=P;if(P=be(),o.box.isEmpty())return;let l=o.box.getBoundingSphere(new Fe);if(l.radius+=20,o.strings.length){let m=new ze(new Float32Array(o.strings),Ke),u=new Ae;u.setIndex(Ce),u.setAttribute("position",Oe),u.setAttribute("aFrom",new G(m,3,0)),u.setAttribute("aTo",new G(m,3,3)),u.setAttribute("aHow",new G(m,3,6)),u.instanceCount=o.strings.length/Ke,u.boundingSphere=l,L.push(u);let a=new Se(u,pe);a.renderOrder=23,a.userData.at=l.center,F.add(a)}if(o.glows.length){let m=new le().setAttribute("position",new q(o.glows,3));m.setAttribute("aLook",new q(o.looks,3)),m.boundingSphere=l,L.push(m);let u=new ce(m,ge);u.renderOrder=22,u.userData.at=l.center,F.add(u)}},te=(o,l,m,u,a)=>{if(E(u,61)>(a?.9:.72))return;let d=a?qe(E(u,62)):["warm","warm","white","holly","multi"][Math.floor(E(u,62)*5)],p=m+l+.02,f=a?.42:.7,n=Math.floor(E(u,63)*60),r=0,i=0,e=o.length;o.forEach((c,g)=>{let v=o[(g+1)%e],w=c.distanceTo(v);if(r+=c.x/e,i-=c.y/e,w<.7)return;let b=[(v.y-c.y)/w*.12,-(v.x-c.x)/w*.12];H([c.x+b[0],p,-(c.y+b[1])],[v.x+b[0],p,-(v.y+b[1])],d,f,n),n+=Math.round(w/f)});let h=Math.sqrt(Math.abs(U.area(o)));B(r,m+l*.45,i,d,Math.min(60,h*2.3+7),E(u,64))},ye=(o,l,m,u)=>{let a=E(u,71);if(a>.86)return;let s=["warm","white","holly","candy","red","green","ice","multi","gold"][Math.floor(E(u,72)*9)],d=.9,p=o.length,f=a<.5?[0,3.4]:[0],t=0,n=0;o.forEach((r,i)=>{let e=o[(i+1)%p],h=o[(i+p-1)%p],c=r.distanceTo(e);if(t+=r.x/p,n-=r.y/p,c<.8)return;let g=(e.y-r.y)/c*.2,v=-(e.x-r.x)/c*.2;for(let y of f)H([r.x+g,l-y,-(r.y+v)],[e.x+g,l-y,-(e.y+v)],s,d,i*3);let w=r.clone().sub(h),b=e.clone().sub(r),A=Math.abs(w.cross(b))/(w.length()*b.length()||1);if(a<.4&&A>.5&&c>6&&w.length()>6)for(let y=m;y<l-1;y+=24)H([r.x+g,y,-(r.y+v)],[r.x+g,Math.min(l,y+24),-(r.y+v)],s,d,i)}),B(t,l,n,s,Math.min(90,Math.sqrt(Math.abs(U.area(o)))*2.2),E(u,73))},x=[],O=!1,oe=new se,xe=[],Ee=[],De=()=>{let o=a=>{let s=a.b[0]?.slice(3,5)??a.t[0]?.slice(10,12)??[0,0];return Math.hypot(s[0]/2-oe.x,-s[1]/2-oe.z)};for(let a of[...V.squares()].sort((s,d)=>o(s)-o(d))){if(V.small&&o(a)>2600)continue;let s=a.b;for(let t=0;t<s.length;t+=400)x.push(()=>{for(let[n,,r,...i]of s.slice(t,t+400)){let e=z(i),h=N(R,e),c=r/2+h.rise;c<26?te(e,c,h.foot,n,c<9):ye(e,h.foot+c,h.foot+5,n)}});let d=new Map;for(let t of a.t){let n=d.get(t[8]);n?n.push(t):d.set(t[8],[t])}let p=[...d];for(let t=0;t<p.length;t+=250)x.push(()=>{for(let[n,r]of p.slice(t,t+250)){let i=r.map(c=>z(c.slice(10))),e=N(R,i.flat()),h=r.length>1?1:0;r.forEach((c,g)=>{if(g<h)return;let v=i[g],w=(c[0]-c[3])/2+e.rise;if(te(v,w,e.foot,n,!0),c[2]===3&&E(n,61)<.62){let b=[0,1,2,3].map(T=>v[T].distanceTo(v[(T+1)%4])),A=b[0]<b[1]?0:1,y=qe(E(n,62)),k=c[0]/2+e.rise+e.foot,D=w+e.foot;for(let T of[A,A+2]){let ne=v[T%4],re=v[(T+1)%4],_=ne.clone().lerp(re,.5);H([ne.x,D,-ne.y],[_.x,k,-_.y],y,.42),H([_.x,k,-_.y],[re.x,D,-re.y],y,.42)}}})}});let f=new Map;for(let t of a.p){let n=f.get(t[8]);n?n.push(t):f.set(t[8],[t])}x.push(()=>{for(let[t,n]of f){let r=N(R,n.filter(i=>!i[1]).flatMap(i=>z(i.slice(10))).concat(z(n[0].slice(10))));for(let i of[...n].sort((e,h)=>h[0]-e[0]).slice(0,3)){let e=z(i.slice(10)),h=(i[0]-i[3])/2+r.rise;Math.abs(U.area(e))<60||(h<26?te(e,h,r.foot,t,h<9):ye(e,r.foot+h,r.foot+(i[1]?i[1]/2:5),t))}}}),x.push(ee)}M.center&&x.push(()=>{let[a,s]=C(M.center.at),d=M.center.within,p=0;for(let[f,...t]of V.roads){if(f<7)continue;let n=z(t),r=22;for(let i=0;i+1<n.length;i++){let e=n[i],h=n[i+1],c=e.distanceTo(h);if(c<.5)continue;let g=h.clone().sub(e).divideScalar(c);for(;r<c;r+=46){let v=e.clone().addScaledVector(g,r);if(Math.hypot(v.x-a,-v.y-s)>d)continue;let w=f*.5+3.5,b=["warm","white","holly","gold"][p++%4],A=R(v.x,-v.y),y=k=>{let D=k/8,T=(D-.5)*2;return[v.x-g.y*w*T,A+8.2+1.5*T*T,-(v.y+g.x*w*T)]};for(let k=0;k<8;k++)H(y(k),y(k+1),b,.36,k*5);xe.push(v.x,A+7.7,-v.y),Ee.push(S.indexOf(b==="holly"?"red":b==="warm"?"gold":b),p%6,3.4)}r-=c}}ee()});let l=M.center&&C(M.center.at),m=xe,u=Ee;x.push(()=>{V.posts.forEach(([d,p,f,t],n)=>{let r=l&&Math.hypot(d-l[0],f-l[1])<M.center.within;if(!r&&t<11&&n%3)return;let i=r?["white","warm","ice","red"][n%4]:["warm","white","red","green","blue"][n%5];m.push(d,p-2.2,f),u.push(S.indexOf(i),n%6,r?2.6:2.1),r&&B(d,p-5,f,i,16)});let a=new le().setAttribute("position",new q(m,3));a.setAttribute("aLook",new q(u,3)),L.push(a);let s=new ce(a,we);s.frustumCulled=!1,s.renderOrder=24,F.add(s)});for(let a of M.strings??[])x.push(()=>{let s=a.line.map(([t,n,r])=>{let[i,e]=C([t,n]);return[i,R(i,e)+r,e]}),d=0;for(let t=0;t+1<s.length;t++)H(s[t],s[t+1],a.kind,a.every??.45,d),d+=Math.round(Math.hypot(...[0,1,2].map(n=>s[t+1][n]-s[t][n]))/(a.every??.45));let p=0;for(let t=0;t+1<s.length;t++)p+=Math.hypot(...[0,1,2].map(n=>s[t+1][n]-s[t][n]));let f=s[s.length>>1];p>7&&B(f[0],f[1]*.5+R(f[0],f[2])*.5,f[2],a.kind,11)});for(let a of M.trees??[])x.push(()=>{let[s,d]=C(a.at),p=R(s,d),f=a.high,t=f*.27,n=Math.round(f*1.1),r=n*14,i=e=>{let h=e/r,c=t*(1-h)+.1,g=h*n*Math.PI*2;return[s+c*Math.cos(g),p+f*(.06+.92*h),d+c*Math.sin(g)]};for(let e=0;e<r;e++)H(i(e),i(e+1),a.kind,.42,e*3);for(let e=0;e<10;e++){let h=e/10*Math.PI*2;H([s+t*Math.cos(h),p+f*.05,d+t*Math.sin(h)],[s,p+f,d],a.kind==="warm"?"gold":"warm",.6,e)}for(let e=0;e<5;e++){let h=(g,v)=>{let w=Math.PI/2+g/10*Math.PI*2;return[s+v*Math.cos(w),p+f*1.05+v*Math.sin(w),d]},c=f*.055;H(h(e*2,c),h(e*2+4,c),"gold",.16)}B(s,p+f*.4,d,a.kind,f*2.4),B(s,p+f*1.05,d,"gold",f*.6)});x.push(ee)},_e=111320*Math.cos(I[0]*Math.PI/180),C=([o,l])=>[(l-I[1])*_e,-(o-I[0])*111320],Me=new ae;return{group:F,glow(o){o>.01&&!O&&(O=!0,De());for(let l=performance.now()+9;x.length&&performance.now()<l;)x.shift()();F.visible=o>.01},ready:()=>O&&!x.length,follow(o,l=o){if(O||oe.copy(l),V.small)for(let m of F.children)m.userData.at&&(m.visible=o.distanceTo(m.userData.at)<2600)},before(o){o.getDrawingBufferSize(Me),de.value.copy(Me).multiplyScalar(.5)},finish(o){let l=K.uFestive.value;l>.02&&J.ready(o)&&J.over(o,l)},dispose(){for(let o of L)o.dispose();J.dispose(),F.removeFromParent()}}}export{me as KINDS,nt as festive};
