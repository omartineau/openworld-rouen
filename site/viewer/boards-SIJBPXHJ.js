/*! OpenCities © 2026 William Zhu and OpenCities contributors | MIT, see LICENSE.txt | City data ODbL 1.0, see ATTRIBUTION.md */
import{Aa as W,O as z,R as Y,c as G,e as j}from"./chunk-EMNBPPX2.js";var ot=["plain","halves","edge","bulbs","rows","screen","soft"],nt=/[\u1100-\u11ff\u3130-\u318f\uac00-\ud7af]/,rt=/[\u1100-\u11ff\u3000-\u30fb\u30fd-\u318f\u3400-\u9fff\uac00-\ud7af\uff01-\uffef]/,at=n=>nt.test(n)?'"Noto Sans KR", "Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans CJK KR", system-ui, sans-serif':'"Noto Sans JP", "Hiragino Sans", "Yu Gothic", Meiryo, "Noto Sans CJK JP", system-ui, sans-serif';function st(n){let w=[],h="",v=()=>{h.trim()&&w.push({text:h.trim(),turned:!0}),h=""};for(let i of n)rt.test(i)&&i!=="\u3000"?(v(),w.push({text:i,turned:!1})):i==="\u30FC"?(v(),w.push({text:i,turned:!0})):h+=i;return v(),w}var K=9,Q=72,Z=1024,F=8;function it(n,w=Z){let h=n.map((V,T)=>[T,...V]).sort((V,T)=>T[2]-V[2]),v=[],i=0,p=0,e=0;for(let[V,T,L]of h)i+T+F>w&&i&&(i=0,p+=e,e=0),v[V]=[i+F/2,p+F/2,Math.min(T,w-F),L],i+=T+F,e=Math.max(e,L+F);return{cells:v,across:w,down:2**Math.ceil(Math.log2(Math.max(1,p+e)))}}function lt(n,w){for(let h=w?Q/2:Q;;h*=.75){let v=it(n.map(([i,p])=>{let e=Math.min(h/Math.min(i,p),(Z-F)/Math.max(i,p));return[Math.ceil(i*e),Math.ceil(p*e)]}));if(v.down<=(w?1024:4096))return v}}function ct(n,w){let{cells:h,across:v,down:i}=lt(n.map(T=>T.size),w);if(typeof document>"u")return{cells:h,across:v,down:i,picture:new Y};let p=document.createElement("canvas"),e=p.getContext("2d");p.width=v,p.height=i,e.fillStyle="#fff",e.textAlign="center",e.textBaseline="middle",n.forEach((T,L)=>{let[P,q,N,l]=h[L],a=T.name,u=l>N*1.4,g=s=>{e.font=`700 ${s}px ${at(a)}`};if(e.save(),e.beginPath(),e.rect(P,q,N,l),e.clip(),u){let s=st(a),S=t=>s.map(({text:o,turned:r})=>r?e.measureText(o).width+t*.2:t*1.06),y=N*.74;for(g(y);y>8&&S(y).reduce((t,o)=>t+o,0)>l*.92;)g(y-=1);let f=S(y),A=q+(l-f.reduce((t,o)=>t+o,0))/2;s.forEach(({text:t,turned:o},r)=>{e.save(),e.translate(P+N/2,A+f[r]/2),o&&e.rotate(Math.PI/2),e.fillText(t,0,y*.04),e.restore(),A+=f[r]})}else{let s=l*.66;for(g(s);s>8&&e.measureText(a).width>N*.9;)g(s-=1);e.fillText(a,P+N/2,q+l/2+s*.04,N*.94)}e.restore()});let V=new W(p);return V.anisotropy=4,{cells:h,across:v,down:i,picture:V}}var mt=n=>`
  attribute vec4 aAt; attribute vec3 aLook; attribute vec3 aColor; attribute vec3 aNext; attribute vec4 aCell;
  varying vec4 vAt; varying vec3 vLook; varying vec3 vColor; varying vec3 vNext; varying vec4 vCell; varying vec3 vOut; varying float vDist;
  void main() { vAt = aAt; vLook = aLook; vColor = aColor; vNext = aNext; vCell = aCell; vOut = normal; vec3 p = position; ${n} }
`,ut=n=>`
  ${n}
  uniform vec3 uSun; uniform vec3 uBeam; uniform vec3 uShade; uniform sampler2D uNames;
  varying vec4 vAt; varying vec3 vLook; varying vec3 vColor; varying vec3 vNext; varying vec4 vCell; varying vec3 vOut;
  void main() {
    vec2 at = vAt.xy, size = vAt.zw; float px = max(fwidth(at.x), fwidth(at.y)) + 0.0005, look = floor(vLook.x + 0.5), seed = vLook.y;
    // Meters from the nearest edge of the board.
    vec2 off = size - abs(at); float rim = look == 9.0 ? 0.0 : min(off.x, off.y), second = 0.0, spark = 0.0;
    if (vLook.z < 0.0) rim = size.x - length(at);
    if (look == 1.0) second = smoothstep(-px, px, -at.y - size.y * 0.42);
    if (look == 2.0) second = 1.0 - smoothstep(-px, px, abs(rim - 0.10) - 0.045);
    if (look == 3.0) {
      // A border of round bulbs, an even number along each side.
      vec2 many = max(vec2(2.0), floor(size * 2.0 / 0.22)), cell = size * 2.0 / many, spot = (fract((at + size) / cell) - 0.5) * cell;
      float bulb = (1.0 - smoothstep(0.03, 0.075, length(spot))) * step(rim, min(cell.x, cell.y)), far = smoothstep(0.05, 0.12, px);
      spark = mix(bulb, 0.45 * step(rim, 0.22), far);
    }
    if (look == 4.0) { float n = max(2.0, floor(size.y * 2.0 / 0.55)), v = (at.y + size.y) / (size.y * 2.0) * n; second = mod(floor(v), 2.0) * (1.0 - smoothstep(0.3, 0.6, px)); vec2 gap = vec2(fract(v), 1.0 - fract(v)); spark = -0.6 * (1.0 - smoothstep(0.04, 0.08, min(gap.x, gap.y))) * (1.0 - smoothstep(0.02, 0.06, px)); }
    if (look == 6.0) {
      // Blurred shapes across the board's short side, as a lit sheet looks out of focus.
      bool lies = size.x > size.y; vec2 q = lies ? at.yx : at; float half_ = min(size.x, size.y), far = max(size.x, size.y) / half_, kind = floor(fract(seed * 7.31) * 3.0), soft = 0.14 + px / half_; q /= half_;
      if (kind == 0.0) second = 1.0 - smoothstep(-far * 0.95, -far * 0.2, q.y);
      else if (kind == 1.0) { float many = max(1.0, floor(far / 0.85)), v = (q.y + far) / (2.0 * far) * many, one = floor(v); vec2 box = vec2(q.x, (fract(v) - 0.5) * 2.0 * far / many), wide = vec2(0.34 + 0.24 * hash(vec2(one, seed)), 0.42); second = 1.0 - smoothstep(-soft, soft, length(max(abs(box) - wide + 0.2, 0.0)) - 0.2); }
      else second = (1.0 - smoothstep(0.34 - soft, 0.34 + soft, abs(q.x))) * smoothstep(0.1, 0.1 + 2.0 * soft, far - abs(q.y));
      second *= 0.85;
    }
    vec3 paint = mix(vColor, vNext, second);
    if (look == 5.0) { float t = uTime * 0.25 + seed * 20.0; paint = mix(vColor, vNext, 0.5 + 0.5 * sin(at.x * 0.9 + sin(at.y * 0.7 + t) * 1.6 + t)); paint *= 0.75 + 0.25 * sin(at.y * 1.3 - t * 0.8); }
    // From far away the letters turn into an even tint, before the picture gets so small that names next to each other mix.
    if (vCell.z > 0.0) { vec2 uv = vCell.xy + (at / size * 0.5 + 0.5) * vCell.zw; vec2 texels = uv * vec2(textureSize(uNames, 0)); float a = length(dFdx(texels)), b = length(dFdy(texels)), far = smoothstep(3.0, 5.0, max(min(a, b), max(a, b) * 0.5)); paint = mix(paint, vNext, mix(texture2D(uNames, uv).a, 0.2, far)); }
    paint = mix(paint, max(vNext, vec3(0.9, 0.7, 0.4)), max(spark, 0.0)) * (1.0 + min(spark, 0.0));
    vec3 light = uShade * (0.56 + 0.12 * vOut.y) + uBeam * max(dot(vOut, uSun), 0.0) * 0.62;
    float power = abs(vLook.z) * (0.78 + 0.22 * hash(vec2(seed, 3.0)));
    // Tubes behind the sheet: brightest in the middle, darker by the frame.
    float even = 0.80 + 0.26 * smoothstep(0.0, 0.35, rim);
    vec3 night = look == 9.0 ? paint * 0.12 : paint * power * even * 1.3 + vec3(0.07) * power + vec3(0.9, 0.75, 0.5) * max(spark, 0.0) * 0.5;
    // The metal frame around the sheet.
    float frame = look == 9.0 ? 0.0 : (1.0 - smoothstep(0.045 - px, 0.045 + px, rim)) * (1.0 - smoothstep(0.03, 0.08, px));
    vec3 day = look == 9.0 ? paint * light : paint * light * 0.96;
    gl_FragColor = vec4(mix(day, night, uNight) * (1.0 - 0.75 * frame), reach());
  }
`,X=n=>`attribute vec2 aAt; attribute vec3 aColor; varying vec2 vAt; varying vec3 vColor; varying float vDist; void main() { vAt = aAt; vColor = aColor; vec3 p = position; ${n} }`,ft=n=>`${n} varying vec2 vAt; varying vec3 vColor; void main() { float a = max(0.0, 1.0 - dot(vAt, vAt)); gl_FragColor = vec4(vColor * a * a * uNight * reach(), 1.0); }`,vt=`
  attribute vec2 aAt; attribute vec3 aColor; attribute vec2 aSize;
  varying vec2 vAt; varying vec3 vColor; varying float vDist;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0); vDist = -mv.z; vAt = aAt;
    // Someone right beside a sign stands in its glow, and a sheet across the whole screen would only cost time.
    float away = smoothstep(5.0, 20.0, vDist); vColor = aColor * away;
    mv.xy += aAt * aSize * step(0.001, away); gl_Position = projectionMatrix * mv;
    // Compared as if it hung in front of its wall, or the wall would cut it off along a hard edge.
    vec4 front = projectionMatrix * vec4(mv.xy, mv.z + min(max(aSize.x, aSize.y), vDist * 0.5), 1.0);
    gl_Position.z = front.z / front.w * gl_Position.w;
  }
`,ht=n=>`
  ${n}
  uniform float uStorm; varying vec2 vAt; varying vec3 vColor;
  void main() { float a = max(0.0, 1.0 - dot(vAt, vAt)); gl_FragColor = vec4(vColor * a * a * uNight * mix(0.2, 1.0, uStorm) * reach() * 0.3, 1.0); }
`,pt=n=>`
  ${n} varying vec2 vAt; varying vec3 vColor;
  void main() {
    float w = fwidth(vAt.x), pane = floor(vAt.x / 1.4), post = band(vAt.x / 1.4 + 0.5, 0.46, 0.54, w / 1.4), lamp = 0.65 + 0.35 * hash(vec2(pane, 7.0));
    float v = clamp(vAt.y, 0.0, 1.0), even = mix(0.55, 1.0, smoothstep(0.0, 0.9, v)) * smoothstep(0.0, 0.03, v) * (1.0 - smoothstep(0.97, 1.0, v));
    float high = 0.14 + 0.26 * hash(vec2(floor(vAt.x / 0.9), 3.0)), soft = max(0.02, fwidth(v)); even *= 0.3 + 0.7 * smoothstep(high - soft, high + soft, v);
    gl_FragColor = vec4(vColor * lamp * even * (1.0 - 0.8 * post) * uNight * reach(), 1.0);
  }
`,U=20;function xt(n,w,{to:h,ground:v,rgb:i,head:p,place:e,daylight:V,own:T,small:L,layer:P,storm:q}){let N=n.map(l=>{let a=h(l.at),u=l.out*Math.PI/180,g=new z(Math.sin(u),0,-Math.cos(u)),s=v(a.x+g.x,-a.y+g.z)+l.up,[S,y]=l.size,f=l.hang==="blade";return{p:a,out:g,w:S,h:y,blade:f,middle:new z(a.x,s+y/2,-a.y).addScaledVector(g,f?.12+S/2:.14)}});return{day(){if(!n.length)return null;let l=n.filter(s=>s.name),a=l.length?ct(l,L):null,u={position:[[],3],normal:[[],3],aAt:[[],4],aLook:[[],3],aColor:[[],3],aNext:[[],3],aCell:[[],4]};a&&T.push(a.picture),n.forEach((s,S)=>{let{out:y,w:f,h:A,blade:t,middle:o}=N[S],r=i(s.colors[0]),c=i(s.colors[1]),m=t?new z(-y.z,0,y.x):y,b=t?s.round?.18:.26:.16,d=s.round?Array.from({length:U},(H,E)=>[Math.cos(E/U*Math.PI*2)*f/2,Math.sin(E/U*Math.PI*2)*A/2]):[[-f/2,-A/2],[f/2,-A/2],[f/2,A/2],[-f/2,A/2]],R=s.name&&a?a.cells[l.indexOf(s)]:null,x=R&&a?[R[0]/a.across,1-(R[1]+R[3])/a.down,R[2]/a.across,R[3]/a.down]:[0,0,0,0],D=S*.618%1,O=(s.glow??1)*(s.round?-1:1),C=(H,E,B,k,M,_,I)=>{let $=o.clone().addScaledVector(k,H).addScaledVector(_,B);u.position[0].push($.x,$.y+E,$.z),u.normal[0].push(M.x,M.y,M.z),u.aAt[0].push(H,E,f/2,A/2),u.aLook[0].push(I,D,O),u.aColor[0].push(...I===K?[.2,.2,.21]:r),u.aNext[0].push(...c),u.aCell[0].push(...I===K?[0,0,0,0]:x)};for(let H of t?[1,-1]:[1]){let E=m.clone().multiplyScalar(H),B=new z(E.z,0,-E.x);for(let k=1;k+1<d.length;k++)for(let[M,_]of[d[0],d[k],d[k+1]])C(M,_,b/2,B,E,E,ot.indexOf(s.look))}let J=new z(m.z,0,-m.x);d.forEach(([H,E],B)=>{let[k,M]=d[(B+1)%d.length],_=Math.hypot(k-H,M-E),I=J.clone().multiplyScalar((M-E)/_).setY(-(k-H)/_);for(let[$,tt,et]of[[H,E,-1],[k,M,-1],[k,M,1],[H,E,-1],[k,M,1],[H,E,1]])C($,tt,et*b/2,J,I,m,K)})});let g=P(mt(e),ut(p),u,{blending:j,depthWrite:!0,side:G,uniforms:{...V,uNames:{value:a?.picture??null}}});return g.name="boards",g.renderOrder=16,g},dark(){let l={position:[[],3],aAt:[[],2],aColor:[[],3]},a=structuredClone(l),u={...structuredClone(l),aSize:[[],2]},g=new z(0,1,0),s=(t,o,r,c)=>{if(!L)for(let[m,b]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])u.position[0].push(t.x,t.y,t.z),u.aAt[0].push(m,b),u.aColor[0].push(...c),u.aSize[0].push(o,r)},S=(t,o,r,c)=>{for(let[m,b]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){let d=t.clone().addScaledVector(o,m).addScaledVector(r,b);l.position[0].push(d.x,d.y,d.z),l.aAt[0].push(m,b),l.aColor[0].push(...c)}},y=(t,o,r,c)=>S(new z(t,v(t,o)+.3,o),new z(r,0,0),new z(0,0,r),c);n.forEach((t,o)=>{let{p:r,out:c,w:m,h:b,blade:d,middle:R}=N[o],x=i(t.colors[t.look==="edge"?1:0]).map(C=>C*(t.glow??1)),D=new z(c.z,0,-c.x);s(R,Math.min(5,m/2+1.5),Math.min(5,b/2+1.5),x),S(new z(r.x,R.y,-r.y).addScaledVector(c,.07),D.clone().multiplyScalar(d?1.5:m/2+.8),g.clone().multiplyScalar(b/2+.9),x.map(C=>C*.3)),d&&S(R,new z(c.x,0,c.z).multiplyScalar(m/2+.7),g.clone().multiplyScalar(b/2+.7),x.map(C=>C*.45));let O=Math.min(1,m*b/3)*.34/(1+t.up/5);(!L||o%2)&&y(r.x+c.x*2.4,-r.y+c.z*2.4,4.5,x.map(C=>C*O*(L?2:1)))});for(let t of w){let o=h(t.from),r=h(t.to),c=o.distanceTo(r)||1,m=new z(-(r.y-o.y)/c,0,-(r.x-o.x)/c),b=i(t.color).map(x=>x*(t.glow??1)),d=(o.x+r.x)/2,R=-(o.y+r.y)/2;s(new z(d+m.x*.1,v(d,R)+t.high/2,R+m.z*.1),Math.min(5,c/2+.8),t.high/2+.8,b);for(let[x,D,O]of[[o,0,0],[r,1,0],[r,1,1],[o,0,0],[r,1,1],[o,0,1]])a.position[0].push(x.x+m.x*.06,v(x.x,-x.y)+.25+O*(t.high-.25),-x.y+m.z*.06),a.aAt[0].push(D*c,O),a.aColor[0].push(...b.map(C=>C*.62));for(let x=0,D=Math.max(1,Math.round(c/4));x<D;x++){let O=o.clone().lerp(r,(x+.5)/D);y(O.x+m.x*1.4,-O.y+m.z*1.4,3.6,b.map(C=>C*.2))}}let f=[],A={side:G,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2};return l.position[0].length&&f.push(P(X(e),ft(p),l,A)),a.position[0].length&&f.push(P(X(e),pt(p),a,A)),u.position[0].length&&f.push(P(vt,ht(p),u,{uniforms:{uStorm:q},side:G})),f.forEach(t=>{t.renderOrder=19}),f}}}export{ot as LOOKS,it as cellsOf,xt as hung,lt as sheetOf,st as stacked};
