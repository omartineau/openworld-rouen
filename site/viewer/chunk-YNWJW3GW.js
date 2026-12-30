/*! OpenCities © 2026 William Zhu and OpenCities contributors | MIT, see LICENSE.txt | City data ODbL 1.0, see ATTRIBUTION.md */
import{b as j}from"./chunk-WUUSRUQO.js";import{$ as l,Ua as d,X as U,c as F,da as V,f as L,la as P,nb as $,qa as m,ya as _}from"./chunk-EMNBPPX2.js";var h=5,X=7*1440,Y=(t,i)=>{for(let r=0;r<t.length;r+=2)if(t[r]<=i&&i<t[r+1]||i+X<t[r+1])return!0;return!1},Z=(t,i)=>{let[r,o]=j(t,i);return r*1440+o},re=t=>/^(bar|pub|nightclub|cinema|theatre)$/.test(t)?2:/^(restaurant|fast_food|food_court|cafe|coffee|tea|ice_cream|bakery|pastry|deli)$/.test(t)?1:0,k=[[.8,.92,1],[1,.62,.2],[1,.26,.78]],ee=3.6,O=5.5,W=`
  attribute vec3 aColor; attribute float aOpen;
  uniform float uScale; uniform float uFar; varying vec3 vColor;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0); float d = max(1.0, -mv.z);
    // Someone in the street sees the windows and signs themselves.
    vColor = aColor * (1.0 - smoothstep(uFar * 0.5, uFar * 1.6, d)) * smoothstep(20.0, 160.0, d) * smoothstep(8.0, 40.0, cameraPosition.y - position.y);
    gl_Position = projectionMatrix * mv;
    #ifdef AIR
    float size = 34.0 * uScale / d;
    // A glow can't get smaller than a few pixels, so far away it gets fainter instead. Otherwise thousands of them add up to a white band.
    vColor *= mix(0.25, 1.0, clamp(size / 16.0, 0.0, 1.0));
    gl_PointSize = clamp(size, 8.0, 160.0);
    // Narrow streets glow over the roofs beside them, so this is tested as if it hung nearer than its door.
    vec4 nearer = projectionMatrix * vec4(mv.xyz * (1.0 - min(60.0, d * 0.3) / d), 1.0); gl_Position.z = nearer.z / nearer.w * gl_Position.w;
    #else
    float size = 3.6 * uScale / d;
    vColor *= mix(0.2, 1.0, clamp(size / 4.0, 0.0, 1.0));
    // Closer, the window itself is large enough to see.
    vColor *= smoothstep(120.0, 420.0, d);
    gl_PointSize = clamp(size, 3.2, 9.0); gl_Position.z -= 0.0003 * gl_Position.w;
    #endif
    if (aOpen < 0.5) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
  }
`,K=`
  uniform float uNight; varying vec3 vColor;
  void main() {
    float d = length(gl_PointCoord - 0.5) * 2.0, a = max(0.0, 1.0 - d);
    #ifdef AIR
    gl_FragColor = vec4(vColor * a * a * 0.28 * uNight, 1.0);
    #else
    gl_FragColor = vec4((vColor + 0.35 * max(vColor.r, vColor.b)) * smoothstep(1.0, 0.35, d) * uNight, 1.0);
    #endif
  }
`,q=`
  attribute vec4 aSpot; attribute vec3 aColor; attribute vec2 aHow; // where the wall meets the ground and which way it faces, then whether it is open and how much the ground rises
  uniform float uFar; varying vec2 vAt; varying vec3 vColor;
  void main() {
    vec2 out2 = vec2(sin(aSpot.w), cos(aSpot.w)), along = vec2(out2.y, -out2.x);
    #ifdef STAND
    vec3 p = vec3(aSpot.x, aSpot.y + 0.4 + 3.1 * position.y, aSpot.z);
    p.xz += along * position.x * 2.4 + out2 * 0.12;
    #else
    vec3 p = vec3(aSpot.x, aSpot.y + aHow.y * position.y + 0.12, aSpot.z);
    p.xz += along * position.x * ${ee.toFixed(1)} + out2 * position.y * ${O.toFixed(1)};
    #endif
    vec4 mv = modelViewMatrix * vec4(p, 1.0); float d = max(1.0, -mv.z);
    vAt = position.xy; vColor = aColor * (1.0 - smoothstep(uFar * 0.4, uFar * 1.3, d));
    #ifdef STAND
    // Someone in the street sees the window that belongs to each sign, in explore/shops.ts.
    vColor *= smoothstep(8.0, 40.0, cameraPosition.y - aSpot.y);
    #else
    // The nearest signs also bring their own light on the pavement, exactly under them.
    vColor *= mix(smoothstep(66.0, 92.0, d), 1.0, smoothstep(8.0, 40.0, cameraPosition.y - aSpot.y));
    #endif
    gl_Position = projectionMatrix * mv; gl_Position.z -= 0.0002 * gl_Position.w;
    if (aHow.x < 0.5) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
  }
`,J=`
  uniform float uNight; varying vec2 vAt; varying vec3 vColor;
  void main() {
    #ifdef STAND
    gl_FragColor = vec4((vColor * 0.7 + 0.25 * max(vColor.r, vColor.b)) * (0.75 + 0.25 * vAt.y) * uNight, 1.0);
    #else
    float side = 1.0 - vAt.x * vAt.x, far = 1.0 - vAt.y; gl_FragColor = vec4(vColor * side * side * far * far * 0.6 * uNight, 1.0);
    #endif
  }
`;function ne(t,i,r){let o=t.shops.length/h,v=new U,I=new Float32Array(o*3),M=new Float32Array(o*4),g=new Float32Array(o*3),N=new Float32Array(o),w=new Float32Array(o*2),B=new Uint32Array(o);for(let e=0;e<o;e++){let[s,C,n,u,Q]=t.shops.slice(e*h,e*h+h),c=s/10,p=C/10,H=n*Math.PI/180,T=Math.sin(H),R=Math.cos(H),z=i(c+T,p+R);I.set([c+T*.8,z+2.6,p+R*.8],e*3),M.set([c,z,p,H],e*4),g.set(k[u]??k[0],e*3),w[e*2+1]=i(c+T*O,p+R*O)-z,B[e]=Q}let f={uniforms:r,transparent:!0,depthWrite:!1,blending:L},E=new V().setAttribute("position",new l(I,3)).setAttribute("aColor",new l(g,3)).setAttribute("aOpen",new l(N,1)),a=new $().setAttribute("position",new l(new Float32Array([-1,0,0,1,0,0,1,1,0,-1,1,0]),3)).setAttribute("aSpot",new m(M,4)).setAttribute("aColor",new m(g,3)).setAttribute("aHow",new m(w,2));a.setIndex([0,1,2,0,2,3]),a.instanceCount=o;let x=new _(E,new d({...f,vertexShader:W,fragmentShader:K})),y=new _(E,new d({...f,defines:{AIR:1},vertexShader:W,fragmentShader:K})),b=new P(a,new d({...f,side:F,vertexShader:q,fragmentShader:J})),S=new P(a,new d({...f,defines:{STAND:1},side:F,vertexShader:q,fragmentShader:J}));b.renderOrder=19,S.renderOrder=19,y.renderOrder=20,x.renderOrder=21;for(let e of[x,y,b,S])e.frustumCulled=!1,v.add(e);let D=-1,G=-1/0,A=0;return{group:v,follow(e){if(!e&&performance.now()-G<5e3)return;G=performance.now();let s=Z(t.zone,e);if(s===D)return;D=s,A=0;let C=t.weeks.map(n=>Y(n,s));for(let n=0;n<o;n++){let u=Number(C[B[n]]);N[n]=w[n*2]=u,A+=u}E.attributes.aOpen.needsUpdate=!0,a.attributes.aHow.needsUpdate=!0},count:()=>A,dispose(){for(let e of[x,y,b,S])e.geometry.dispose(),e.material.dispose();v.removeFromParent()}}}export{h as a,X as b,Y as c,Z as d,re as e,k as f,ee as g,O as h,ne as i};
