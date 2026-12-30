/*! OpenCities © 2026 William Zhu and OpenCities contributors | MIT, see LICENSE.txt | City data ODbL 1.0, see ATTRIBUTION.md */
import{a as P}from"./chunk-EDLG7A7D.js";import{a as N,b as W}from"./chunk-3KNPK7QM.js";import"./chunk-BND2OSUW.js";import{L as y,O as h,Pa as F,S as E,T as D,Ua as V,Z as O,d as q,gb as _,l as z,la as B,x as A}from"./chunk-EMNBPPX2.js";var j=`
float h31(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float n3(vec3 p) { vec3 i = floor(p), f = fract(p); f *= f * (3. - 2. * f); return mix(mix(mix(h31(i), h31(i + vec3(1, 0, 0)), f.x), mix(h31(i + vec3(0, 1, 0)), h31(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(h31(i + vec3(0, 0, 1)), h31(i + vec3(1, 0, 1)), f.x), mix(h31(i + vec3(0, 1, 1)), h31(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
float f3(vec3 p, int n) { float a = .5, s = 0.; for (int i = 0; i < 6; i++) { if (i >= n) break; s += a * n3(p); p = p * 2.07 + 11.3; a *= .5; } return s; }`,I=`
varying vec2 vUv; uniform vec3 uSun, uLight, uTop, uLow; uniform vec4 uAir, uCloud, uMore; uniform float uTime; uniform int uFine;
${j}
const float R = 6360e3, TOP = 6440e3;
/** Height over the ground t metres along d. The way over the middle of the earth would be too coarse for 32 bits. */
float highAt(float t, vec3 d) { return 80. + t * d.y + t * t * (1. - d.y * d.y) / (2. * R); }
float outOf(vec3 o, vec3 d, float r) { float b = dot(o, d), c = dot(o, o) - r * r, h = b * b - c; return h < 0. ? -1. : -b + sqrt(h); }
/** How much air, haze and ozone lies at a height. */
vec3 airAt(float h) { return vec3(exp(-h / 8000.), exp(-h / 1300.) * uAir.y, max(0., 1. - abs(h - 25000.) / 15000.)); }
const vec3 BLUE = vec3(5.8e-6, 13.5e-6, 33.1e-6), OZONE = vec3(.65e-6, 1.88e-6, .085e-6); const float DUST = 6e-6;
vec3 lost(vec3 a) { return exp(-(BLUE * a.x + DUST * 1.1 * a.y + OZONE * a.z)); }
vec3 toSun(vec3 p) {
  // The earth is in the way after sunset.
  float b = dot(p, uSun), c = dot(p, p) - R * R; if (b < 0. && b * b > c) return vec3(0.);
  float L = outOf(p, uSun, TOP) / 6.; vec3 a = vec3(0.); for (int i = 0; i < 6; i++) a += airAt(length(p + uSun * (float(i) + .5) * L) - R) * L; return lost(a);
}
float hg(float m, float g) { float k = 1. + g * g - 2. * g * m; return (1. - g * g) / (12.566 * k * sqrt(k)); }
vec3 air(vec3 d) {
  vec3 o = vec3(0., R + 80., 0.); float L = outOf(o, d, TOP), was = 0., m = dot(d, uSun); vec3 sum = vec3(0.), many = vec3(0.), a = vec3(0.);
  float ray = .0596831 * (1. + m * m), mie = mix(hg(m, .76), hg(m, -.1), .25);
  for (int i = 0; i < 18; i++) { // short steps near the ground, where most of the air is
    float t = L * pow((float(i) + 1.) / 18., 2.2), s = t - was; vec3 p = o + d * (was + s * .5), q = airAt(length(p) - R) * s; a += q * .5; vec3 sun = toSun(p), here = lost(a); a += q * .5; was = t;
    sum += here * sun * (BLUE * q.x * ray + DUST * q.y * mie); many += here * (sun + .02) * (BLUE * q.x + DUST * q.y) * .055; // light that is scattered more than once comes from everywhere
  }
  vec3 c = (sum + many) * uAir.x; return mix(c, vec3(dot(c, vec3(.3, .59, .11))), uAir.z);
}
/** How thick the cloud is at a point. h: height in the layer from 0 to 1. */
float cloud(vec3 p, float h, int detail) {
  vec3 w = p + vec3(uTime * 9., 0., uTime * 4.); float big = f3(vec3(w.xz / 5200., 3.7), 3) * 1.14, field = smoothstep(.25, .8, n3(vec3(w.xz / 21000., 9.1))) * .16;
  // Flat below, heaped above: the higher up, the more is needed to be cloud.
  float need = 1. - uCloud.x - field + h * h * .3 * (1. - uCloud.x * .6), d = big - need * .82; if (d < -.12) return 0.;
  d += (f3(w / vec3(900., 700., 900.) + 5., detail > 3 ? 4 : 3) - .47) * .5; if (d <= 0.) return 0.;
  if (detail > 3) { float puff = 1. - abs(2. * f3(w / 230. + 2., 4) * 1.07 - 1.); d -= puff * puff * .2 * (1. - smoothstep(.08, .4, d)); }
  return smoothstep(0., uMore.z, d) * smoothstep(0., .09, h) * (1. - smoothstep(.82, 1., h));
}
void main() {
  float up = vUv.y * vUv.y * 1.5707963, a = (vUv.x - .5) * 6.2831853; vec3 d = vec3(cos(a) * cos(up), sin(up), sin(a) * cos(up));
  vec3 sky = air(d), o = vec3(0., R + 80., 0.); float m = dot(d, uSun), veil = 1.; vec3 c = sky, above = air(normalize(vec3(.2, 1., .1))) * 3.;
  // Keep the low sun's colour in the air and in the light bounced onto the cloud bases.
  vec3 tint = mix(uTop, uLow, exp(-up * 6.));
  sky = mix(sky, tint, uMore.w);
  above = mix(above, uTop * 3., uMore.w);
  c = sky;
  // After sunset the sun still shines on whatever is high enough.
  float rise = degrees(asin(uSun.y)); vec3 high = mix(uLight, vec3(dot(uLight, vec3(.3, .59, .11))), .3) * uMore.x, sunny = high * smoothstep(-1.8, -.6, rise), iced = high * smoothstep(-4.8, -2.4, rise);
  // Ice clouds: long threads that the wind has drawn out.
  if (uCloud.w > 0. && up > .015) {
    float t = outOf(o, d, R + 9000.); vec2 p = (d * t).xz / 9000.; p = mat2(.82, .57, -.57, .82) * p; vec2 q = p + (vec2(f3(vec3(p * .7, 1.), 4), f3(vec3(p * .7, 8.), 4)) - .5) * .4;
    float thread = f3(vec3(q * vec2(.5, 4.2), 2.), 6) * .72 + f3(vec3(p * 5.5, 4.), 4) * .28, k = smoothstep(.5, .95, thread + .24 * f3(vec3(q * .33, 5.), 3) * 1.1) * smoothstep(.34, .62, f3(vec3(p * .28, 15.), 3) + .1) * uCloud.w;
    k *= .6 * smoothstep(.015, .16, up); c = mix(c, iced * (.13 + .5 * hg(m, .62)) + sky * .6, k); veil *= 1. - k * .75;
  }
  // The clouds below them, step by step from here to there.
  float t0 = outOf(o, d, R + uMore.y), t1 = outOf(o, d, R + uMore.y + uCloud.y);
  if (uCloud.x > 0. && t0 < 95000.) {
    int n = uFine > 0 ? 72 : 20; t1 = min(t1, t0 + uCloud.y * 9.); float s = (t1 - t0) / float(n), t = t0 + s * h31(vec3(gl_FragCoord.xy, 3.)), T = 1., deep = 0., weight = 0.; vec3 sum = vec3(0.);
    float lobe0 = mix(hg(m, .78), hg(m, -.2), .3), lobe1 = mix(hg(m, .5), hg(m, -.1), .4), lobe2 = .0796;
    for (int i = 0; i < 72; i++) {
      if (i >= n || T < .012) break;
      vec3 p = d * t; float h = clamp((highAt(t, d) - uMore.y) / uCloud.y, 0., 1.); p.y = h * uCloud.y; float k = cloud(p, h, uFine > 0 ? 4 : 3);
      if (k > .002) {
        float shade = 0., l = 70.; vec3 q = p;
        for (int j = 0; j < 6; j++) { q += uSun * l; float g = q.y / uCloud.y; if (g > 1. || (g < 0. && uSun.y < 0.)) break; shade += cloud(q, clamp(g, 0., 1.), 3) * l; l *= 1.75; }
        // Light that bounces around in the cloud gets deeper into it than light that comes straight from the sun.
        float o_ = shade * uCloud.z, sun = exp(-o_) * lobe0 + .55 * exp(-o_ * .28) * lobe1 + .55 * exp(-o_ * .09) * lobe2, take = 1. - exp(-k * uCloud.z * s);
        vec3 light = sunny * sun * 3.1 + above * (.07 + .17 * h) + uAir.w * vec3(1., .72, .46) * (1. - h) * .5 + sky * .12;
        sum += T * take * light; deep += T * take * t; weight += T * take; T *= 1. - take;
      }
      t += s;
    }
    if (weight > .001) { float far_ = exp(-pow(deep / weight / 42000., 1.3)); vec3 body = sum / weight; body = mix(vec3(dot(body, vec3(.3, .59, .11))), body, 1. - uAir.z * .6); float k = weight * smoothstep(.0, .03, up); c = mix(c, mix(sky, body, far_), k); veil *= pow(max(0., 1. - k), 3.); }
  }
  c += uAir.w * vec3(1., .62, .34) * .22 * exp(-up * 7.);
  gl_FragColor = vec4(max(c, 0.), veil);
}`,p={alpine:[[.006,.062,.215],[.52,.89,1.32],[2.68,2.53,2.32]],dawn:[[.049,.135,.38],[1.35,.77,.62],[3.45,1.49,.93]],gold:[[.009,.061,.185],[.96,.69,.49],[4.84,2.27,.89]],ember:[[.012,.015,.056],[1.17,.228,.071],[5.85,1.04,.25]],moon:[[.002,.004,.016],[.037,.08,.16],[.292,.51,.84]]};function K(t,e){let u=e?p.dawn:p.ember,[f,l,w,i]=t>=12?[p.gold,p.alpine,12,40]:t>=2?[u,p.gold,2,12]:[p.moon,u,-9,2],n=y.smoothstep(t,w,i);return f.map((a,v)=>new h().fromArray(a).lerp(new h().fromArray(l[v]),n))}function Z(t,e){let u=y.degToRad(t),f=Math.cos(u),l=Math.sin(u);return e.set(0,f,l,1,0,0,0,l,-f)}function X(t,e,u,f){let l=matchMedia("(pointer: coarse)").matches?1024:2048,w=()=>new D(512,128,{type:A,depthBuffer:!1,wrapS:z}),i=w(),n=w(),a={uSun:{value:new h},uLight:{value:new h},uTop:{value:new h},uLow:{value:new h},uAir:{value:new E},uCloud:{value:new E},uMore:{value:new E},uTime:{value:300},uFine:{value:0}},v=new B(new F(2,2),new V({vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:I,uniforms:a,depthWrite:!1,depthTest:!1,blending:q}));v.frustumCulled=!1;let C=new _,b=new O;b.add(v);let L=!1,R=!1;function H(r,o=!1){let m=t.getRenderTarget(),s=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),d=t.autoClear;N(t,()=>{try{t.autoClear=!1,t.setRenderTarget(r),o?W(t,b,C,null,()=>R).then(()=>{R||(L=!0,f())}).catch(M=>console.warn("Could not prepare the sky.",M)):t.render(b,C)}finally{t.setRenderTarget(m,s,g),t.autoClear=d}})}H(i,!0);let k,c=0,S=300,T=0,x=.6;function G(r){k=r;let o=r==="night",m=a.uSun.value.set(...P[r].disc).normalize(),s=o?-9:y.radToDeg(Math.asin(m.y)),[g,d,M]=K(s,r==="sunrise");a.uTop.value.copy(g),a.uLow.value.copy(d),a.uLight.value.copy(M),a.uAir.value.set(o?.16:13,o?1.2:1,.03,o?.018:0),a.uCloud.value.set(o?.26:.38,o?900:1100,.016,o?.25:.45),a.uMore.value.set(o?.08:r==="afternoon"?1.25:.8,1100,.2,o?.35:s<12?.76:.16),a.uTime.value=S,a.uFine.value=u?1:0;let U=u?l:512;i.setSize(U,U/4),i.scissorTest=!1,H(i),e.uDome.value=e.uNextDome.value=i.texture,e.uBlend.value=T=c=0,x=.6}return{update(r,o,m){if(!L)return;if(Z(m,e.uEquator.value),k!==r){if(e.uDrawn.value=u?0:Math.max(0,e.uDrawn.value-o*3),e.uDrawn.value>0)return;G(r)}if(e.uDrawn.value=u?1:Math.min(1,e.uDrawn.value+o*2),u)return;if(S+=o,T>0){T-=o;return}let s=l/64,g=s*s/4;if(c<g){c||(n.setSize(l,l/4),n.scissorTest=!0,a.uTime.value=S,a.uFine.value=1);let d=x<1?4:1;n.scissor.set(c%s*64,Math.floor(c/s)*64,d*64,64),H(n),c+=d;return}e.uNextDome.value=n.texture,e.uBlend.value=Math.min(1,e.uBlend.value+o/x),!(e.uBlend.value<1)&&([i,n]=[n,i],e.uDome.value=e.uNextDome.value=i.texture,e.uBlend.value=c=0,T=40,x=25)},dispose(){R=!0,i.dispose(),n.dispose(),v.geometry.dispose(),v.material.dispose()}}}export{Z as equator,X as heaven,K as skyLight};
/*! Jetpack City sky, Copyright (c) 2026 dannomayernotabot; Cloud Lab lighting, Copyright (c) 2026 Lovis Odin;
 * Holo sky blending and Milky Way, Copyright (c) 2026 andyszy. MIT, see DATA-LICENSE.md. */
