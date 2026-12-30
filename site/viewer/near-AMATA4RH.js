/*! OpenCities © 2026 William Zhu and OpenCities contributors | MIT, see LICENSE.txt | City data ODbL 1.0, see ATTRIBUTION.md */
import{a as Et,b as tt,e as Rt,g as Ht}from"./chunk-3KNPK7QM.js";import{G as At,S as kt,a as Tt,x as St,y as Mt,z as zt}from"./chunk-BND2OSUW.js";import{$ as Fe,Ba as wt,L as Ce,N as lt,O as ne,R as ct,S as Ie,T as ft,Ua as je,V as Ye,Z as ut,_ as Xe,ba as dt,c as Pe,ca as Je,da as pt,ea as mt,fa as et,g as Le,h as Re,i as He,ja as ht,ka as vt,kb as bt,la as Be,nb as yt,o as Qe,oa as xt,qa as Ue,sa as gt,t as rt,v as it,z as st}from"./chunk-EMNBPPX2.js";var We=`
  varying vec3 vPos; varying vec3 vNear; varying vec3 vNormal2; varying vec4 vColor2; varying vec2 vPicture; varying float vDist; flat varying int vKind; flat varying int vSpot;
`,Pt=`
  attribute vec4 aColor; attribute vec2 aPicture; attribute float aKind;
  ${We}
  void main() {
    vec4 at = modelMatrix * vec4(position, 1.0);
    vPos = at.xyz; vNear = position * modelMatrix[0][0]; vNormal2 = normal; vColor2 = aColor; vPicture = aPicture * 32.0;
    int kind = int(aKind + 0.5);
    vKind = kind & 15; vSpot = kind >> 4;
    vec4 mv = viewMatrix * at;
    vDist = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,$e=`
  ${St}
  ${zt}
  ${Mt}
  ${At}
  ${kt}
  uniform vec3 uTone[4]; uniform float uHelp; uniform float uStorm; uniform vec3 uSky;
  ${Tt}
  uniform sampler2D uSheet; uniform sampler2D uOwnMap; uniform mat4 uOwnView; uniform float uOwnCell; uniform float uFoot;
  ${We}
  uniform vec4 uSpots[16];
  #ifdef BLADES
  varying vec4 vTuft; varying float vEdge;
  #endif
  float hash(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
  float noise(vec3 p) {
    vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y), f.z);
  }
  // A folded leaf over a darker layer. Keep its tip inside the cell even when turned.
  float leafLayer(vec2 p, float below, float blur) {
    p.x += 0.5 * floor(p.y);
    float seed = hash(vec3(floor(p), 7.0));
    vec2 axis = vec2(cos(seed * 6.283185), sin(seed * 6.283185));
    vec2 q = (fract(p) - 0.5 - 0.07 * axis) * mat2(axis, vec2(-axis.y, axis.x));
    float edge = q.x * q.x + abs(q.y) * 0.94;
    return mix(below, 1.16 + 0.4 * (seed - 0.5) + 0.12 * smoothstep(-blur, blur, q.y),
               1.0 - smoothstep(0.16 - blur, 0.16 + blur, edge));
  }
  // One layer of short strokes lying across each other, dark in the gaps between them.
  float turfLayer(vec2 p, float below, float blur) {
    float column = floor(p.x), a = dots(vec2(column, 3.0)), y = p.y + a * 5.0, b = dots(vec2(column, floor(y) + 9.0));
    vec2 q = vec2(fract(p.x) - 0.5, fract(y));
    q.x += (b - 0.5) * (q.y - 0.5) * 0.7;
    return mix(below, 0.8 + 0.2 * q.y + 0.24 * b, 1.0 - smoothstep(-blur, blur, abs(q.x) - 0.38 * (1.0 - q.y * q.y) * step(0.25, b)));
  }
  float turf(vec2 p, float px) {
    // Bent a little, so no two patches lie the same way.
    p += 0.03 * vec2(soft(p * 7.0), soft(p * 7.0 + 31.0)) + 0.016 * vec2(soft(p * 41.0), soft(p * 41.0 + 11.0));
    float blur = clamp(px * 80.0, 0.08, 0.6);
    float low = turfLayer(p * mat2(0.6, 0.8, -0.8, 0.6) * vec2(125.0, 27.0), 0.74, blur);
    low = turfLayer(p * mat2(0.94, -0.34, 0.34, 0.94) * vec2(115.0, 24.0), low, blur);
    return turfLayer(p * mat2(0.26, 0.97, -0.97, 0.26) * vec2(105.0, 22.0), low, blur);
  }
  float own(vec3 p, vec3 n) {
    vec3 s = (uOwnView * vec4(p + n * uOwnCell * 1.6, 1.0)).xyz * 0.5 + 0.5;
    // Paving can reach far beyond the light shape that the shadow picture covers. Nothing there is in the landmark's own shadow.
    if (max(abs(s.x - 0.5), abs(s.y - 0.5)) > 0.495 || s.z > 1.0) return 1.0;
    vec2 size = vec2(textureSize(uOwnMap, 0)), at = s.xy * size - 0.5, f = fract(at);
    #ifdef BLADES
    // Tufts cover each other many times over, so they look the shadow up once.
    return step(s.z - 0.0006, texture2D(uOwnMap, s.xy).r);
    #endif
    float open = 0.0;
    for (int i = -1; i <= 2; i++) for (int j = -1; j <= 2; j++) open += (i == -1 ? 1.0 - f.x : i == 2 ? f.x : 1.0) * (j == -1 ? 1.0 - f.y : j == 2 ? f.y : 1.0) * step(s.z - 0.0006, texture2D(uOwnMap, (floor(at) + 0.5 + vec2(float(i), float(j))) / size).r);
    return open / 9.0;
  }
  void main() {
    float cover = 1.0;
    #ifdef BLADES
    float blade = 1.0;
    {
      // Blades stand side by side along the card. Each has its own height, lean and shade.
      float x = vTuft.x * 85.0, fine = max(fwidth(x), 0.001), y = vTuft.y, shade = 1.0;
      cover = 0.0;
      for (int i = -1; i <= 1; i++) {
        float one = floor(x) + float(i), a = dots(vec2(one, vTuft.w)), b = dots(vec2(one + 0.5, vTuft.w + 3.0));
        float up = y / (0.55 + 0.45 * a), half2 = 0.46 * (1.0 - up * up);
        float much = clamp((half2 - abs(x - one - 0.5 - (b - 0.5) * (0.5 + 1.8 * y * y))) / fine + 0.5, 0.0, 1.0) * step(up, 1.0) * step(a * 0.999, vTuft.z) * step(0.3 * b - 0.05, y);
        // Too small to see one by one, so let part of the ground through.
        much = min(much, mix(1.0, 2.0 * half2, smoothstep(0.7, 2.0, fine)));
        if (much > cover) { cover = much; shade = 0.84 + 0.32 * b; }
      }
      if (cover < 0.05) discard;
      // Toward the edge of the patch, tufts take the color of the lawn beyond them.
      blade = mix(1.02, (0.82 + 0.36 * y) * shade, vEdge);
    }
    #endif
    vec3 n = normalize(vNormal2), eye = normalize(cameraPosition - vPos), paint = vColor2.rgb;
    // Which way the triangle itself faces decides which side is seen.
    vec3 flat2 = normalize(cross(dFdx(vPos), dFdy(vPos)));
    if (dot(flat2, eye) < 0.0) flat2 = -flat2;
    #ifdef BLADES
    paint *= blade;
    flat2 = vec3(0.0, 1.0, 0.0);
    #else
    if (dot(n, flat2) < 0.0) n = -n;
    #endif
    float open = clamp(vColor2.a * 255.0 / 248.0, 0.0, 1.0), px = max(length(dFdx(vNear)), length(dFdy(vNear))), rough = 0.9, shine = 0.0, lamp = 0.0;
    bool wall = abs(n.y) < 0.6;
    vec2 along = normalize(vec2(-n.z, n.x) + 1e-5), at = vec2(dot(vNear.xz, along), vNear.y);
    float clump = 0.5;
    // The model's broad patches stay visible after the close grass detail fades.
    bool weathered = vKind <= 3 || vKind == 7 || vKind == 13;
    if (weathered || vKind == 14) {
      float broad = noise(vNear * 0.21) * 0.6 + noise(vNear * 0.9) * 0.4;
      paint *= 0.95 + 0.2 * broad;
      // Some tufts are yellower and some darker, as in a real lawn.
      if (vKind == 14 && vDist < 30.0) paint *= mix(vec3(1.0), mix(vec3(0.88, 0.95, 0.9), vec3(1.13, 1.05, 0.96), soft(vNear.xz * 5.0) * 0.6 + soft(vNear.xz * 23.0) * 0.4), 1.0 - smoothstep(8.0, 30.0, vDist));
    }
    #ifndef BLADES
    if (vKind == 14) {
      if (vDist < 160.0 && !wall) {
        paint *= 1.0 + 0.38 * grassDetail(vPos.xz, vDist);
        if (px < 0.025) {
          vec2 p = vNear.xz * mat2(0.8, 0.6, -0.6, 0.8);
          float grain = (soft(p * 38.0) - 0.5) * (1.0 - smoothstep(0.008, 0.025, px));
          grain += (soft(vNear.xz * 97.0) - 0.5) * (1.0 - smoothstep(0.003, 0.01, px));
          paint *= 1.0 + 0.18 * grain;
          if (px < 0.018) paint *= mix(1.0, turf(vNear.xz, px), 1.0 - smoothstep(0.005, 0.018, px));
        }
      }
    } else if (vKind == 15) {
      // Keep the local plants' own colors. Smaller sprays break up the sides as well as the top.
      if (vDist < 160.0) {
        float close = 1.0 - smoothstep(20.0, 160.0, vDist);
        clump = mix(0.5, noise(vPos * 5.3), close);
        paint *= leafShade(clump, 1.0);
        if (px < 0.12) paint *= leafShade(noise(vPos * 17.0), close * (1.0 - smoothstep(0.03, 0.12, px)));
        if (px < 0.03) {
          vec2 p = abs(n.y) > 0.6 ? vNear.xz : abs(n.x) > abs(n.z) ? vNear.zy : vNear.xy;
          float blur = clamp(px * 5.0, 0.012, 0.09);
          float low = leafLayer(p * 16.0, 0.89, blur);
          float high = leafLayer(p * mat2(0.8, 0.6, -0.6, 0.8) * 12.0 + 0.37, low, blur);
          paint *= mix(1.0, high, close * (1.0 - smoothstep(0.006, 0.03, px)));
        }
      }
    } else if (vKind == 10 || vKind == 11) {
      // A picture can repeat. From far away it stays inside its own spot on the sheet.
      vec4 spot = uSpots[vSpot]; vec2 dx = dFdx(vPicture), dy = dFdy(vPicture); float wide = max(1.0, 8.0 * max(length(dx), length(dy)));
      vec4 c = textureGrad(uSheet, spot.xy + fract(vPicture) * spot.zw, dx * spot.zw / wide, dy * spot.zw / wide);
      // Smaller than that, a pattern would shimmer, so it fades to its average.
      float blur = smoothstep(1.0, 3.0, wide);
      if (blur > 0.0) {
        vec4 all = vec4(0.0);
        for (int i = 0; i < 16; i++) { vec4 one = textureGrad(uSheet, spot.xy + (vec2(float(i % 4), float(i / 4)) + 0.5) * 0.25 * spot.zw, vec2(spot.z * 0.125, 0.0), vec2(0.0, spot.w * 0.125)); all += vec4(one.rgb * one.a, one.a); }
        c = mix(c, vec4(all.rgb / max(all.a, 0.001), all.a / 16.0), blur);
      }
      // Up close the edge of a cutout is sharp. Far away a mesh lets part of the light through.
      cover = mix(clamp((c.a - 0.5) / max(fwidth(c.a), 0.001) + 0.5, 0.0, 1.0), c.a, max(blur, smoothstep(0.02, 0.1, max(length(dx), length(dy)))));
      if (cover < 0.05) discard;
      paint *= c.rgb; rough = 0.5; lamp = 0.9;
    } else if (weathered) {
      float grain = 1.0 - smoothstep(0.03, 0.12, px);
      // Limestone is warmer than the open sky makes it look.
      if (vKind < 2 || vKind == 13) paint = pow(paint, vec3(0.86)) * vec3(1.03, 1.0, 0.94);
      if (wall) paint *= 1.0 - 0.12 * smoothstep(0.55, 0.85, noise(vNear * vec3(1.1, 0.1, 1.1)));
      if (grain > 0.0) paint *= 1.0 + (noise(vNear * 11.0) - 0.5) * 0.16 * grain;
      if (wall && (vKind == 0 || vKind == 2 || vKind == 13)) {
        vec2 block = vKind != 2 ? vec2(1.1, 0.42) : vec2(0.225, 0.075);
        float row = floor(at.y / block.y), sharp = 1.0 - smoothstep(block.y * 0.16, block.y * 0.5, px);
        if (sharp > 0.0) {
          vec2 q = vec2(at.x / block.x + mod(row, 2.0) * 0.5, at.y / block.y), f = fract(q), gap = min(f, 1.0 - f) * block;
          float joint = 1.0 - smoothstep(0.0, max(block.y * 0.06, px * 1.2), min(gap.x, gap.y)), one = hash(vec3(floor(q.x), row, 5.0));
          paint *= 1.0 + (one - 0.5) * (vKind != 2 ? 0.13 : 0.36) * sharp;
          paint *= 1.0 - joint * 0.26 * sharp;
        }
      }
      if (vKind == 3) {
        float seam = fract(at.x / 0.6), sharp = 1.0 - smoothstep(0.08, 0.3, px);
        paint *= 1.0 - 0.2 * sharp * (1.0 - smoothstep(0.03, 0.09, min(seam, 1.0 - seam)));
        rough = 0.6; shine = 0.12;
      }
    } else if (vKind == 4) { rough = 0.35; shine = 0.14; paint *= 0.95 + 0.1 * noise(vNear * 0.8); }
    else if (vKind == 5) { rough = 0.4; shine = 0.4; }
    else if (vKind == 6) { rough = 0.3; shine = 0.55; paint *= 0.9 + 0.2 * noise(vNear * 1.3); }
    else if (vKind == 8) { rough = 0.08; shine = 0.5; vec3 room = floor(vNear * vec3(0.62, 0.3, 0.62) + n * 0.01); lamp = step(0.55, hash(room)) * (0.4 + 0.6 * hash(room + 7.0)); }
    else { lamp = 1.0; if (vKind == 12) paint = mix(min(paint * 1.65, vec3(1.0)), paint, uNight); }
    #endif
    if (weathered || vKind == 14) paint *= mix(vec3(0.88, 0.86, 0.82), vec3(1.0), smoothstep(0.05, 0.5, open));
    paint = mix(paint, vec3(dot(paint, vec3(0.3, 0.59, 0.11))), 0.12);
    if (vKind == 15) paint = leafSnow(paint, n.y, clump);
    else if (n.y > 0.35) paint = mix(paint, vec3(1.1), uSnow * 0.9 * open * smoothstep(0.35, 0.7, n.y));

    vec3 tone = uTone[3];
    paint = mix(paint, tone, uHelp * 0.6);

    float facing = max(dot(n, uSun), 0.0), sun = facing * (1.0 - uStorm * 0.75);
    if (sun > 0.0) {
      sun *= own(vPos, flat2);
      #ifdef PHOTO
      // Other buildings' shadows, looked up a little way out so the plain shape doesn't shade the detailed one.
      if (sun > 0.0) sun *= reached(vPos + uSun * 6.0, n);
      #endif
    }
    float sky = mix(0.5, 1.24, sqrt(open));
    vec3 ambient = uShade * skylight(n) * sky;
    // Light the ground sends back up warms the underside of ledges.
    ambient += uBeam * vec3(0.10, 0.085, 0.06) * (0.5 - 0.5 * n.y) * open;
    vec3 lit = paint * (ambient + uBeam * sun * 0.74);
    // Pale stone in full sun keeps its joints and carving instead of turning white.
    lit = mix(lit, 0.72 + 0.3 * (1.0 - exp(-(lit - 0.72) / 0.3)), step(0.72, lit));
    if (shine > 0.0) {
      vec3 r = reflect(-eye, n), seen = r.y > 0.0 ? skyIn(r) : streetIn(r);
      #ifdef MIRROR
      // A little way out, past the plain shape that the picture of the roofs holds.
      if (vKind == 8 && vDist < 1500.0) seen = mirrored(vPos + n * 4.0, r, uFoot, 1.0 - smoothstep(180.0, 450.0, vDist));
      #endif
      float graze = pow(1.0 - max(dot(n, eye), 0.0), 4.0), much = clamp(shine + (1.0 - shine) * graze * (1.0 - rough), 0.0, 1.0) * mix(0.4, 1.0, open);
      bool metal = vKind == 5 || vKind == 6;
      lit = mix(lit, seen * (metal ? paint * 1.35 : vec3(0.85)), much * (metal ? 0.8 : 0.7));
      lit += uGlare * (metal ? paint : vec3(1.0)) * pow(max(dot(r, normalize(uDisc)), 0.0), mix(160.0, 12.0, rough)) * step(0.001, sun) * shine * 1.3 * (1.0 - uStorm);
    }
    float over = vPos.y - uFoot;
    lit *= mix(0.82, 1.0, smoothstep(0.0, 8.0, over));
    // After dark: lit windows and lamps, and floodlights from below.
    if (uNight > 0.0) {
      vec3 warm = vec3(1.0, 0.76, 0.46);
      if (vKind == 10) lit = mix(lit, paint * vec3(1.0, 0.95, 0.82), uNight * lamp);
      else if (vKind == 9) lit = mix(lit, mix(paint, warm, 0.42) * (0.78 + 0.37 * abs(n.x * 0.8 + n.z * 0.6)), uNight);
      // Lamps on the ground all around, so what faces up or hides in a corner stays darker and every ledge shows.
      else if (vKind == 13) lit = mix(lit, paint * vec3(0.98, 1.0, 1.03) * (0.64 + 0.36 * abs(n.x * 0.8 + n.z * 0.6)) * mix(0.38, 1.0, open) * (1.0 - 0.45 * max(n.y, 0.0)) * (0.9 + 0.22 * exp(-max(over, 0.0) / 16.0)), uNight);
      else if (vKind == 12) lit = mix(lit, paint * (0.80 + 0.22 * abs(n.x * 0.8 + n.z * 0.6) + 0.16 * n.y + 0.22 * exp(-max(over, 0.0) / 5.0)), uNight);
      else if (vKind == 8) lit += warm * lamp * uNight * 0.7;
      else lit += paint * vec3(1.0, 0.72, 0.42) * uNight * (0.22 + 0.5 * exp(-max(over, 0.0) / 22.0)) * mix(0.35, 1.0, open) * (0.65 - 0.35 * n.y);
    }
    gl_FragColor = vec4(haze(lit, vDist, vPos), cover);
  }
`;function nt(g,c,l){let E=Math.min(1,Math.max(0,(g/l-.75)/.25));return 1.25*Math.min(1,(c/Math.max(g,.001))**2)*(1-E*E*(3-2*E))}var Ct=(g,c)=>{let l=g*.754878+c*.56984;return Math.floor((l-Math.floor(l))*127)/127},Ft=.5,Ut=`
  attribute vec4 root;
  attribute vec4 tint;
  attribute vec4 slope;
  uniform vec3 uFeet, uTrail, uLawnOrigin;
  uniform float uRadius, uClose, uTime, uSnow, uDensity, uWide;
  varying vec4 vTuft; varying float vEdge;
  ${We}
  void main() {
    vec3 delta = root.xyz - uFeet, path = uTrail - uFeet;
    float behind = clamp(dot(delta, path) / max(dot(path, path), 0.0001), 0.0, 1.0);
    vec3 away = delta - path * behind;
    float press = (1.0 - smoothstep(0.12, 0.51, length(away))) * (1.0 - 0.78 * behind);
    float seed = fract(root.w * (position.z + 1.0) + position.z * 0.38197);
    float away2 = length(delta), distanceRatio = away2 / uRadius, grown = max(1.0, away2 / uClose);
    // Tufts leave a blade at a time without getting shorter.
    float left = 1.25 / (grown * grown) * (1.0 - smoothstep(0.75, 1.0, distanceRatio));
    float full = clamp((left - slope.w) / (0.25 * slope.w + 0.001), 0.0, 1.0);
    float snow = 1.0 - smoothstep(0.1, 0.8, uSnow);
    float angle = root.w * 6.283185 + position.z * 2.4 + seed * 1.4;
    vec2 axis = vec2(cos(angle), sin(angle)), side = vec2(-axis.y, axis.x);
    float t = position.y, h = (0.075 + seed * 0.03) * snow;
    float gust = sin(dot(root.xz, vec2(1.6, 0.9)) - uTime * 2.7);
    float flutter = sin(uTime * 9.0 + angle + dot(root.xz, vec2(8.0, 5.0)));
    vec2 bend = axis * 0.42 + vec2(0.85, 0.35) * (0.12 + gust * 0.15 + flutter * 0.04);
    bend += press * (away.xz / max(length(away.xz), 0.07) + side * flutter * 0.2);
    // A low-discrepancy sequence fills the cell, starting at its sampled root.
    vec2 cell = fract(root.xz * uDensity);
    vec2 spread = (fract(cell + position.z * vec2(0.754878, 0.569840)) - cell) / uDensity;
    // A card ends where the lawn ends, so its blades don't stand on the paving.
    float edge = slope.z * ${Ft.toFixed(1)};
    float across = position.x * min(uWide * grown, 0.3 * uWide + 2.0 * edge) * step(0.001, full);
    vec2 base = spread * min(1.0, 0.3 + edge * uDensity) + side * across;
    vec2 offset = base + h * bend * t;
    vPos = root.xyz + vec3(offset.x, dot(slope.xy, base) + h * t * (1.0 - press * 0.7) - 0.002, offset.y);
    vEdge = 1.0 - smoothstep(0.55, 0.95, distanceRatio);
    vec2 lean = mix(-slope.xy, bend * 0.3, t * vEdge);
    vNormal2 = normalize(vec3(lean.x, 1.0, lean.y));
    vColor2 = tint;
    vTuft = vec4(across, t, full, seed * 61.0 + position.z * 7.0);
    // Sample the ground's model-local patches at the blade base, not its moving tip.
    vNear = root.xyz - uLawnOrigin + vec3(base.x, dot(slope.xy, base), base.y);
    vKind = 14; vSpot = 0; vPicture = vec2(0.0);
    vec4 mv = viewMatrix * vec4(vPos, 1.0);
    vDist = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;function Se(g,c,l,E){let d=Math.ceil((g+1)*l),m=0;for(let b=-d;b<d;b++)for(let F=-d;F<d;F++)nt(Math.max(0,(Math.hypot(F+.5,b+.5)-.71)/l-.71),c,g)>Ct(F,b)&&m++;let k={triangles:m*E*2,bytes:m*24+1024};return{radius:g,close:c,density:l,pad:d,capacity:m,cards:E,cost:k}}var De={small:Se(10,2.8,7,2),large:Se(14,4.4,9,2)},jt=[De.small,Se(8,2.6,6,2),Se(6,2,5,2),Se(5,1.8,4,1),Se(3,1.4,3,1)];function Bt(g,c,l){let E=g?De.small:De.large,d=({cost:m})=>m.triangles<=c.triangles&&m.bytes<=c.bytes;if(d(E))return E;if(l)return jt.find(d)}function Dt(g,c,l,E,d,m,k,b,F={}){let W=new Uint32Array(g.length/3),J=0,N=W.length;for(let w=0;w<g.length;w+=3){let H=g[w]*4;l[H+1]<=76||((c[H+3]&15)===14?W[J++]=w:W[--N]=w)}if(!J)return;W.copyWithin(J,N);let ue=J+W.length-N,{radius:K,close:V,density:T,pad:oe,capacity:z,cards:le}=k,y=oe*2,Z=new ne,de=new ne,h={value:0},v=new yt,R=[],ce=[];for(let w=0;w<le;w++){let H=R.length/3;R.push(-.5,0,w,.5,0,w,-.5,1,w,.5,1,w),ce.push(H,H+1,H+2,H+2,H+1,H+3)}v.setAttribute("position",new dt(R,3)),v.setIndex(ce);let O=new Ue(new Float32Array(z*4),4),be=new Ue(new Uint8Array(z*4),4,!0),ae=new Ue(new Int8Array(z*4),4,!0);v.setAttribute("root",O),v.setAttribute("tint",be),v.setAttribute("slope",ae);let pe=new je({vertexShader:Ut,fragmentShader:$e,side:Pe,defines:{...F,BLADES:1},alphaToCoverage:!0,blending:Le,blendSrc:He,blendDst:Re,blendSrcAlpha:Re,blendDstAlpha:He,uniforms:{...b,uFeet:{value:Z},uTrail:{value:de},uLawnOrigin:{value:d},uRadius:{value:K},uClose:{value:V},uDensity:{value:T},uWide:{value:1.75/T},uTime:h}}),Q=new Be(v,pe);Q.frustumCulled=!1,Q.visible=!1,Q.renderOrder=11;let q=new Int32Array(y*y),B=new Float32Array(y*y),Y=new Float32Array(y*y),Oe=1/0,me=1/0,re=0,he=new ne,Me=w=>{let H=he.fromBufferAttribute(O,w).distanceTo(Z);return H<7&&nt(H,V,K)>ae.getW(w)},$={x:0,z:0,seed:0};function ze(w,H){let D=Math.imul(w,73856093)^Math.imul(H,19349663);D=Math.imul(D^D>>>16,73244475),D^=D>>>16,$.x=(w+(D&1023)/1024)/T,$.z=(H+(D>>>10&1023)/1024)/T,$.seed=(D>>>20)/4096}function Ke(w,H){q.fill(-1);let D=!1,X=0,ye=w*T-oe,ve=H*T-oe;for(let i=0;i<ue&&!(i===J&&!D);i++){let o=W[i],s=g[o]*4,f=g[o+1]*4,n=g[o+2]*4,r=d.x+m*c[s],a=d.z+m*c[s+2],t=d.x+m*c[f],u=d.z+m*c[f+2],A=d.x+m*c[n],p=d.z+m*c[n+2],S=Math.max(ye,Math.floor(Math.min(r,t,A)*T)),L=Math.min(ye+y-1,Math.floor(Math.max(r,t,A)*T));if(S>L)continue;let ee=Math.max(ve,Math.floor(Math.min(a,u,p)*T)),I=Math.min(ve+y-1,Math.floor(Math.max(a,u,p)*T)),M=(t-r)*(p-a)-(u-a)*(A-r);if(!M||ee>I)continue;let xe=Math.sign(M);for(let U=ee;U<=I;U++){let ge=S,ie=L;for(let P=0;P<3;P++){let we=P?P===1?t:A:r,fe=P?P===1?u:p:a,te=P?P===1?A:r:t,j=xe*(fe-(P?P===1?p:a:u)),G=xe*(te-we),x=G*((G>0?U+1:U)/T-fe)-j*we;j>0?ge=Math.max(ge,Math.floor(-x/j*T)):j<0?ie=Math.min(ie,Math.floor(-x/j*T)):x<0&&(ie=-1/0)}for(let P=ge;P<=ie;P++){ze(P,U);let{x:we,z:fe}=$,te=((we-r)*(p-a)-(fe-a)*(A-r))/M,C=((fe-a)*(t-r)-(we-r)*(u-a))/M;if(te<0||C<0||te+C>1)continue;let j=d.y+m*((1-te-C)*c[s+1]+te*c[f+1]+C*c[n+1]),G=(U-ve)*y+P-ye;i>=J?q[G]>=0&&j>=B[G]-.001&&j<B[G]+.2&&(q[G]=-1):(q[G]<0||B[G]<j)&&(q[G]=o,B[G]=j,D=!0)}}}let e=y-1;Y.fill(99);for(let i=1;i>=-1;i-=2)for(let o=1;o<e;o++){let s=(i>0?o:e-o)*y;for(let f=1;f<e;f++){let n=s+(i>0?f:e-f),r=n-i*y;if(q[n]<0){Y[n]=0;continue}let a=Y[n],t=Y[n-i]+1,u=Y[r]+1,A=Y[r-1]+1.4,p=Y[r+1]+1.4;t<a&&(a=t),u<a&&(a=u),A<a&&(a=A),p<a&&(a=p),Y[n]=a}}for(let i=0;i<y;i++)for(let o=0;o<y;o++){let s=i*y+o,f=q[s];if(f<0||X===z)continue;let n=Ct(o+ye,i+ve);if((o+.5-oe)**2+(i+.5-oe)**2>(T*(Math.min(K,V*Math.sqrt(1.25/(n+1e-6)))+.71)+.71)**2||(ze(o+ye,i+ve),nt(Math.max(0,Math.sqrt(($.x-w)**2+($.z-H)**2)-.71),V,K)<=n))continue;let r=g[f]*4,a=g[f+1]*4,t=g[f+2]*4,u=c[a]-c[r],A=c[a+2]-c[r+2],p=c[t]-c[r],S=c[t+2]-c[r+2],L=u*S-A*p,ee=c[a+1]-c[r+1],I=c[t+1]-c[r+1];O.setXYZW(X,$.x,B[s],$.z,$.seed),ae.setXYZW(X,Math.max(-1,Math.min(1,(ee*S-I*A)/L)),Math.max(-1,Math.min(1,(I*u-ee*p)/L)),Math.min(1,(Y[s]-1)/T/Ft),n);for(let M=0;M<4;M++)be.array[4*X+M]=E[r+M];X++}v.instanceCount=X,O.needsUpdate=be.needsUpdate=ae.needsUpdate=!0}return{mesh:Q,size:k,hasBlades(){if(re<v.instanceCount&&Me(re))return!0;for(re=0;re<v.instanceCount;re++)if(Me(re))return!0;return!1},follow(w,H){if(!w||b.uSnow.value>=.8){Q.visible=!1;return}h.value+=H,!H||!Q.visible||w.distanceToSquared(Z)>4?de.copy(w):de.lerp(w,1-Math.exp(-H*6)),Z.copy(w);let D=Math.round(w.x),X=Math.round(w.z);(D!==Oe||X!==me)&&(Ke(D,X),Oe=D,me=X),Q.visible=v.instanceCount>0},dispose(){Q.removeFromParent(),v.dispose(),pe.dispose()}}}var Nt=560,Ne=1e3,Ge={small:{triangles:14e4,bytes:45e6},large:{triangles:65e4,bytes:25e7}},Wt={small:{triangles:45e3,bytes:15e6},large:{triangles:12e4,bytes:5e7}};function $t(g,c,l){let E=[...g].sort((k,b)=>k.far-b.far),d=[],m=k=>E.reduce((b,F)=>b+F.cost[k],c.cost[k]);for(;E.length&&(m("triangles")>l.triangles||m("bytes")>l.bytes);){if(E[E.length-1].far<=c.far+60)return null;d.push(E.pop())}return d}var Gt=g=>new Response(g.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();function _t(g){let c=new DataView(g).getUint32(0,!0),l=JSON.parse(new TextDecoder().decode(new Uint8Array(g,4,c))),E=new Uint8Array(g),d=l.corners,m=l.faces*3;if(4+c+m*3+d*15+l.drawn*4+l.picture!==E.length)throw new Error("This landmark's file is cut short.");let k=4+c,b=h=>E.subarray(k,k+=h),F=h=>{let[v,R,ce]=[b(h),b(h),b(h)];return O=>v[O]|R[O]<<8|ce[O]<<16},W=new Uint32Array(m),J=F(m);for(let h=0,v=0;h<m;h++){let R=v-J(h);W[h]=R,R===v&&v++}let N=new Uint16Array(d*4),ue=new Int8Array(d*4),K=new Uint8Array(d*4),V=new Uint16Array(d*2);for(let h of[0,1,2]){let v=F(d);for(let R=0,ce=0;R<d;R++){let O=v(R);ce+=O>>>1^-(O&1),N[R*4+h]=ce}}for(let h of[0,1,2]){let v=b(d);for(let R=0;R<d;R++)ue[R*4+h]=(v[R]<<24>>24)*4}let T=b(d),oe=b(d),z=b(d),le=Array.from({length:l.palette.length/6},(h,v)=>parseInt(l.palette.slice(v*6,v*6+6),16)),y=b(l.drawn*4),Z=new Xe,de=new ne;for(let h=0,v=0;h<d;h++){let R=le[oe[h]];K.set([R>>16,R>>8&255,R&255,z[h]*8],h*4),N[h*4+3]=T[h],(T[h]&15)===14&&Z.expandByPoint(de.fromArray(N,h*4)),((T[h]&15)===10||(T[h]&15)===11)&&(V[h*2]=y[v]|y[v+1]<<8,V[h*2+1]=y[v+2]|y[v+3]<<8,v+=4)}return{head:l,index:W,place:N,normal:ue,color:K,picture:V,grass:Z,image:l.picture?E.slice(k):null}}function an(g,c,l,E,d){let m=new Map,k=new Set,b=new ne,F=l.small?"small":"large",W=new Map,J=new gt,N=[],ue=[],K,V=new Map,T=new Map,oe=(e,i)=>Math.max(e.box.getSize(Z).length()/Math.max(1,e.box.distanceToPoint(i)),40/Math.max(1,T.get(e)?.distanceToPoint(i)??1/0)),z=null,le=!1,y=e=>e.box.distanceToPoint(b),Z=new ne,de=new Ye,h=new Map,v=Array.from({length:8},()=>new Ie),R=new Ie,ce=new lt,O=new ht(b),be=new ne,ae,pe=new Set,Q=0,q,B,Y=e=>(e.box.getSize(Z),Nt+Math.max(Z.x,Z.y,Z.z)*.25),Oe=(e,i)=>{let o=i+2e3;if(!J.intersectsBox(e))return o;if(e.containsPoint(b)){let p=e.getCenter(be).distanceToSquared(b),S=p&&O.intersectBox(e,be)?Math.min(1,be.distanceToSquared(b)/p):1;return S?-Ne*Math.sqrt(S):o}let s=1,f=-1,n=1,r=-1,a=p=>{let S=Ce.clamp(p.x/p.w,-1,1),L=Ce.clamp(p.y/p.w,-1,1);s=Math.min(s,S),f=Math.max(f,S),n=Math.min(n,L),r=Math.max(r,L)},t=!1;for(let p=0;p<8;p++){let S=v[p].set(p&1?e.max.x:e.min.x,p&2?e.max.y:e.min.y,p&4?e.max.z:e.min.z,1).applyMatrix4(de);S.z>=-S.w?a(S):t=!0}if(t)for(let p=0;p<8;p++)for(let S=1;S<=4;S*=2){if(p&S)continue;let L=v[p],ee=v[p|S],I=L.z+L.w,M=ee.z+ee.w;I<0!=M<0&&a(R.lerpVectors(L,ee,I/(I-M)))}let u=Math.max(0,f-s)*Math.max(0,r-n)/4,A=Math.min(1-s,1+f,1-n,1+r);return Ce.lerp(o,i*.25-Ne*Math.sqrt(u),Ce.smoothstep(A,0,.04))},me=e=>{let i=h.get(e);if(i!==void 0)return i;let o=Oe(e.box,y(e));return h.set(e,o),o},re=e=>{e.away(),m.delete(e.spot.index)},he=new Map,Me=(e,i)=>{clearTimeout(he.get(e)?.timer);let o=setTimeout(()=>{he.delete(e),E()},1e4);he.set(e,{timer:o,evictedAt:i})},$=e=>W.get(e.index)??(e.sections?{triangles:e.sections.triangles,bytes:e.sections.triangles*130}:Wt[F]),ze=()=>[...m.values()].map(e=>({s:e,cost:e.cost,far:me(e.spot)})),Ke=(e,i=ze())=>{let o=$t(i,{cost:$(e),far:me(e)},Ge[F]);if(K&&o?.length)return null;let s=he.get(e);if(!o?.length||!s)return o;let f=s.evictedAt;return!f||f.origin.distanceToSquared(b)<100&&f.direction.dot(O.direction)>Math.SQRT1_2?null:me(e)<Nt&&o.every(({s:n})=>!J.intersectsBox(n.spot.box))?o:null},w=e=>{let i=g.filter(t=>!m.has(t.index)&&!V.has(t)&&!k.has(t.index)&&y(t)<Y(t)).sort((t,u)=>me(t)-me(u)),o=i.length?ze():[],s,f,n,r;for(let t of i){let u=Ke(t,o);if(!u){K&&!t.sections&&!W.has(t.index)&&(n??=t);continue}if(!u.length){f=t;break}s||(s=t,r=u)}for(let t of pe)r?.some(({s:u})=>u===t)||pe.delete(t);let a=s&&!pe.size;if(a||s!==ae||s&&ce.angleTo(e.quaternion)>Math.PI/18){let t=Date.now();a&&(Q=t+8e3,r?.forEach(({s:u})=>pe.add(u))),ae=s,ce.copy(e.quaternion),clearTimeout(q),q=s&&t<Q?setTimeout(()=>{q=void 0,E()},Math.min(350,Q-t)):void 0}return f??=n,B&&B.spot!==s&&B.spot!==f&&(B=void 0),s&&q===void 0?s:f},H=async(e,i,o)=>{let s=new AbortController,f=e===ae,n=f&&Date.now()>=Q,r=()=>{let a=Ke(e);return a?!f&&!a.length?y(e)<=Ne:y(e)>=Y(e)?!1:a.length?!n&&(e!==ae||q!==void 0)?!1:(a.forEach(({s:t})=>{re(t),Me(t.spot,O.clone())}),!0):!0:!1};z={spot:e,stop:s};try{if(e.sections){let x=await e.sections.get(s.signal);if(le||s.signal.aborted||!r())return;m.set(e.index,{spot:e,cost:$(e),away:l.sections(e.index,x,e.sections.known)});return}let a;if(B?.spot===e)a=B.data,B=void 0;else{let x=await fetch(`${c}/${e.name}${l.small?"-small":""}.bin`,{signal:s.signal});if(!x.ok)throw new Error(`${e.name}: ${x.status}`);a=_t(await Gt(x))}a.grass.isEmpty()||T.set(e,new Xe(...[a.grass.min,a.grass.max].map(x=>x.clone().multiplyScalar(a.head.step).add(e.at).add(new ne(...a.head.low)))).union(e.box));let{head:t,index:u,place:A,normal:p,color:S,picture:L,image:ee,grass:I}=a,M=new pt,xe=new xt(new Uint8Array(4),1,1),U=xe,ge;xe.needsUpdate=!0,ee&&(ge=await createImageBitmap(new Blob([ee],{type:"image/webp"})),U=new ct(ge),Object.assign(U,{flipY:!1,generateMipmaps:!0,minFilter:rt,anisotropy:8,needsUpdate:!0}));let ie=l.small?1024:2048,P=U.image;if(W.set(e.index,{triangles:t.faces,bytes:u.byteLength+A.byteLength+p.byteLength+S.byteLength+L.byteLength+P.width*P.height*5.4+ie*ie*5}),le||s.signal.aborted||!r()){!le&&!s.signal.aborted&&!B&&(B={spot:e,data:a}),U.dispose(),xe.dispose(),ge?.close();return}M.setIndex(new Fe(u,1));let we=new mt(A,4);M.setAttribute("position",new et(we,3,0)),M.setAttribute("aKind",new et(we,1,3)),M.setAttribute("normal",new Fe(p,4,!0)),M.setAttribute("aColor",new Fe(S,4,!0)),M.setAttribute("aPicture",new Fe(L,2,!0)),M.boundingSphere=new Je(new ne(32768,32768,32768),57e3);let fe=new ft(ie,ie,{format:st,minFilter:Qe,magFilter:Qe,depthTexture:new wt(ie,ie,it)}),te=new je({defines:l.skin.defines,vertexShader:Pt,fragmentShader:$e,side:Pe,alphaToCoverage:!0,blending:Le,blendSrc:He,blendDst:Re,blendSrcAlpha:Re,blendDstAlpha:He,uniforms:{...l.skin.uniforms,uSheet:{value:U},uSpots:{value:Array.from({length:16},(x,Te)=>new Ie(...t.spots?.[Te]??[0,0,1,1]))},uOwnMap:{value:fe.depthTexture},uOwnView:{value:new Ye},uOwnCell:{value:1},uFoot:{value:e.at.y}}}),C=new Be(M,te);C.position.set(e.at.x+t.low[0],e.at.y+t.low[1],e.at.z+t.low[2]),C.scale.setScalar(t.step),C.renderOrder=10,C.updateMatrixWorld();let j=()=>le||s.signal.aborted,G=()=>{for(let x of new Set([M,te,U,xe,fe]))x.dispose();ge?.close()};try{if(d?.(C),await tt(i,C,o,l.scene,j),j()||!r())return;if(U!==xe){let ke=i.getContext();if(await Ht(ke),j()||!r())return;i.initTexture(U),Rt(ke)}l.scene.add(C);let x,Te={mesh:C,shadow:fe,sun:new ne},Ae=!1,Ee=()=>{x?.dispose(),x=void 0,Ae=!1};if(!I.isEmpty()){I.applyMatrix4(C.matrixWorld);let ke=_=>{if(!x)return;let{cost:se}=x.size;return se.triangles>_.triangles||se.bytes>_.bytes?Ee():(_.triangles-=se.triangles,_.bytes-=se.bytes,!0)},Ot=(_,se,ot,Vt,qt)=>{let at=_?I.distanceToPoint(_):1/0;if(at>24||te.uniforms.uSnow.value>=.8)return Ee();let Ve=Bt(l.small,ot,Vt);if(!Ve)return Ee();x&&x.size!==Ve&&Ee();let _e=at<=Ve.radius+1;if(!_e&&!Ae)return Ee();if(!x&&(x=Dt(u,A,p,S,C.position,t.step,Ve,te.uniforms,l.skin.defines),!x)){Te.grass=void 0;return}if(qt&&_e&&_){if(x.follow(_,se),!x.hasBlades()){x.mesh.visible=!1,Ae&&ue.push(ke);return}}else x.mesh.parent&&x.follow(_e?_:void 0,se);if(ke(ot)&&!Ae){Ae=!0;let qe=x,Ze=()=>j()||x!==qe;d?.(qe.mesh),tt(i,qe.mesh,o,l.scene,Ze).then(()=>{Ze()||(l.scene.add(qe.mesh),E())}).catch(Lt=>{Ze()||(Ee(),Te.grass=void 0,console.error(`Could not prepare grass for ${e.name}`,Lt))})}},Kt=_=>te.uniforms.uSnow.value<.8&&I.distanceToPoint(_)<=(K?120:80);Te.grass={follow:Ot,wanted:Kt,rank(_){let se=I.distanceToPoint(_);return x?.mesh.visible&&se<x.size.radius?se-2:se}}}m.set(e.index,{spot:e,cost:$(e),own:Te,away(){Ee(),l.swap(e.index,!1),l.scene.remove(C),G()}})}finally{C.parent||G()}l.swap(e.index,!0)}catch{s.signal.aborted||k.add(e.index)}finally{z?.stop===s&&(z=null,f&&!m.has(e.index)&&!k.has(e.index)&&Me(e),le||E())}},D=e=>{if(K=e&&[...T.values()].some(n=>n.distanceToPoint(e)<=(K?120:80))?De.small.cost:void 0,!K||!e)return V.clear();for(let[n,r]of V)oe(n,e)>r*1.5&&V.delete(n);let i=g.filter(n=>m.has(n.index)||(n.sections||W.has(n.index))&&!V.has(n)&&!k.has(n.index)&&y(n)<Y(n)),o={...Ge[F]},s=(n,r=T.get(n)??n.box)=>{let{triangles:a,bytes:t}=$(n),u=r.distanceToPoint(e)>50?K:{triangles:0,bytes:0};return a+u.triangles>o.triangles||t+u.bytes>o.bytes?!1:(o.triangles-=a,o.bytes-=t,!0)};if(i.every(n=>s(n)))return;Object.assign(o,Ge[F]);let f=n=>oe(n,e)*(m.has(n.index)?1.5:1);for(let n of i.sort((r,a)=>f(a)-f(r))){if(s(n))continue;V.set(n,oe(n,e)),z?.spot===n&&(z.stop.abort(),z=null);let r=m.get(n.index);r&&re(r)}},X=new vt({side:Pe}),ye=(e,i,o,s)=>{let f=i.box.getBoundingSphere(new Je),n=f.radius*1.03,r=new bt(-n,n,n,-n,1,n*2+2),a=new ut;r.position.copy(f.center).addScaledVector(s,n+1),r.lookAt(f.center),r.updateMatrixWorld();let t=new Be(o.mesh.geometry,X);t.position.copy(o.mesh.position),t.scale.copy(o.mesh.scale),t.frustumCulled=!1,a.add(t);let u=e.getRenderTarget();e.setRenderTarget(o.shadow),e.clear(),Et(e,()=>e.render(a,r)),e.setRenderTarget(u),o.mesh.material.uniforms.uOwnView.value.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),o.mesh.material.uniforms.uOwnCell.value=2*n/o.shadow.width,o.sun.copy(s)},ve=()=>{for(let{timer:e}of he.values())clearTimeout(e);he.clear(),clearTimeout(q),q=void 0,ae=void 0,pe.clear(),B=void 0,z?.stop.abort(),z=null};return{park:ve,step(e,i,o,s=0){b.copy(i.position),i.updateMatrixWorld(),O.direction.set(0,0,-1).applyQuaternion(i.quaternion),J.setFromProjectionMatrix(de.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse)),h.clear();for(let t of[...m.values()])y(t.spot)>Ne&&re(t);if(D(o),z&&y(z.spot)>Ne&&(z.stop.abort(),z=null),!z||ae||B){let t=w(i);!z&&t&&H(t,e,i)}let f=l.skin.uniforms.uSun.value,n={...Ge[F]};N.length=0;for(let{spot:t,own:u,cost:A}of m.values())n.triangles-=A.triangles,n.bytes-=A.bytes,u&&(u.sun.equals(f)||ye(e,t,u,f),u.grass&&N.push(u.grass));o&&N.length>1&&N.sort((t,u)=>t.rank(o)-u.rank(o));let r=n.triangles,a=N.length>1;for(let t of N)t.follow(o,s,n,n.triangles===r,a);for(let t of ue)t(n);ue.length=0,N.length=0},dispose(){le=!0,ve();for(let e of[...m.values()])re(e);X.dispose()}}}export{Ge as ROOM,$t as makeRoom,an as nearby,_t as readNear};
