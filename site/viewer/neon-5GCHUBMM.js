/*! OpenCities © 2026 William Zhu and OpenCities contributors | MIT, see LICENSE.txt | City data ODbL 1.0, see ATTRIBUTION.md */
import{a as a0}from"./chunk-O72VGGBV.js";import{a as n0}from"./chunk-BFM6B3JV.js";import{u as r0,y as Pe}from"./chunk-KNGOFBCX.js";import"./chunk-3KNPK7QM.js";import"./chunk-BND2OSUW.js";import{La as we,M as le,O as ce,R as Le,Ra as Me,S as Ye,T as Je,Ua as he,X as Qe,Y as Se,Z as Xe,b as Be,ba as ze,c as se,da as Fe,e as pe,g as $e,gb as t0,hb as o0,i as We,la as ve,oa as Ze,r as _e,t as Ie,w as Ue,x as Ge,y as Ke,ya as e0}from"./chunk-EMNBPPX2.js";var c0=["smile","love","cool","wink","boom","party","sleep","jackpot","cowboy","alien","rocker","melt"],i0=`
  const vec3 INK = vec3(0.23, 0.12, 0.04);
  float edge(float d) { float w = max(fwidth(d), 0.0005); return 1.0 - smoothstep(-w, w, d); }
  float ovalAt(vec2 p, vec2 c, vec2 r) { return edge((length((p - c) / r) - 1.0) * min(r.x, r.y)); }
  float lineAt(vec2 p, vec2 a, vec2 b, float r) { vec2 q = p - a, d = b - a; return edge(length(q - d * clamp(dot(q, d) / dot(d, d), 0.0, 1.0)) - r); }
  float boxAt(vec2 p, vec2 c, vec2 h, float r) { vec2 q = abs(p - c) - h + r; return edge(length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r); }
  /** Part of a ring: its middle, its radius, how thick, and how far it reaches to each side of straight down. */
  float bowAt(vec2 p, vec2 c, float R, float r, float half2) { vec2 q = p - c; float a = atan(q.x, -q.y), b = clamp(a, -half2, half2); return edge(length(q - R * vec2(sin(b), -cos(b))) - r); }
  float heartAt(vec2 p, vec2 c, float s) { vec2 q = (p - c) / s; q.y -= 0.1; q.x = abs(q.x); q.y += 0.55; float d = q.y + q.x > 1.0 ? sqrt(dot(q - vec2(0.25, 0.75), q - vec2(0.25, 0.75))) - 0.3536 : sqrt(min(dot(q - vec2(0.0, 1.0), q - vec2(0.0, 1.0)), dot(q - 0.5 * max(q.x + q.y, 0.0), q - 0.5 * max(q.x + q.y, 0.0)))) * sign(q.x - q.y); return edge(d * s); }
  vec2 spin(vec2 p, float a) { float c = cos(a), s = sin(a); return vec2(p.x * c - p.y * s, p.x * s + p.y * c); }
  float rand(float n) { return fract(sin(n * 91.345) * 47453.5453); }
  /** The round skin, with light from above and warm cheeks. */
  vec3 skin(vec2 p, vec3 high, vec3 low) {
    float r = length(p - vec2(0.0, 0.12));
    vec3 c = mix(high, low, smoothstep(0.2, 1.12, r));
    return mix(c, vec3(1.0, 1.0, 0.9), 0.5 * (1.0 - smoothstep(0.0, 0.55, length((p - vec2(-0.3, 0.74)) * vec2(1.0, 1.7)))));
  }
  vec3 yellow(vec2 p) { return skin(p, vec3(1.0, 0.86, 0.20), vec3(1.0, 0.60, 0.04)); }
  vec3 blush(vec3 c, vec2 p, float much) { vec2 q = (vec2(abs(p.x), p.y) - vec2(0.58, 0.10)) / vec2(0.18, 0.12); return mix(c, vec3(1.0, 0.36, 0.26), much * (1.0 - smoothstep(0.15, 1.0, length(q)))); }
  /** An open, laughing mouth with teeth and a tongue. */
  vec3 laugh(vec3 c, vec2 p, float y, float w, float h) {
    vec2 q = (p - vec2(0.0, y)) / vec2(w, h); float in2 = edge((length(q) - 1.0) * h) * edge((q.y - 0.02) * h);
    vec3 m = mix(vec3(0.36, 0.05, 0.05), vec3(0.95, 0.32, 0.36), ovalAt(p, vec2(0.0, y - h * 0.98), vec2(w * 0.62, h * 0.52)));
    m = mix(m, vec3(1.0), edge((-q.y - 0.24) * h) * edge((abs(q.x) - 0.86) * w));
    return mix(c, m, in2);
  }
  float blinkAt(float t, float every) { float s = fract(t / every); return 1.0 - 0.94 * (1.0 - smoothstep(0.0, 0.035, abs(s - 0.5))); }

  vec3 smileFace(vec2 p, float t) {
    p -= vec2(0.08 * sin(t * 0.8), 0.03 * sin(t * 1.1)); vec3 c = blush(yellow(p), p, 0.35); float b = blinkAt(t, 3.1);
    float d = max(ovalAt(p, vec2(-0.29, 0.42), vec2(0.095, 0.17 * b)), ovalAt(p, vec2(0.29, 0.42), vec2(0.095, 0.17 * b)));
    d = max(d, bowAt(p, vec2(0.0, 0.34), 0.53, 0.036, 1.03)); d = max(d, max(ovalAt(p, vec2(-0.455, 0.067), vec2(0.055)), ovalAt(p, vec2(0.455, 0.067), vec2(0.055))));
    return mix(c, INK, d);
  }
  vec3 loveFace(vec2 p, float t) {
    // One beat at a time, because a double beat flashes red too often.
    float beat = exp(-pow((fract(t * 0.6) - 0.15) * 11.0, 2.0)); vec3 c = blush(yellow(p), p, 0.6);
    for (int i = 0; i < 9; i++) { float n = float(i), k = fract(t * 0.16 + rand(n)); vec2 at = vec2(rand(n + 3.0) * 1.8 - 0.9 + 0.07 * sin(t * 1.5 + n), -0.5 + 1.6 * k); c = mix(c, vec3(1.0, 0.25, 0.42), 0.55 * heartAt(p, at, 0.07 + 0.07 * rand(n + 9.0)) * sin(k * 3.1416)); }
    c = laugh(c, p, 0.12, 0.46, 0.44);
    for (int i = 0; i < 2; i++) { vec2 at = vec2(i == 0 ? -0.33 : 0.33, 0.45); float size = 0.40 * (1.0 + 0.16 * beat); c = mix(c, vec3(0.70, 0.02, 0.10), heartAt(p, at, size * 1.13)); c = mix(c, vec3(1.0, 0.12, 0.24), heartAt(p, at, size)); c = mix(c, vec3(1.0, 0.72, 0.76), 0.85 * ovalAt(spin(p - at, 0.6), vec2(-0.085, 0.085) * (1.0 + 0.16 * beat), vec2(0.055, 0.028))); }
    return c;
  }
  vec3 coolFace(vec2 p, float t) {
    p = spin(p - vec2(0.0, 0.1), 0.07 * sin(t * 1.4)) + vec2(0.0, 0.1); vec3 c = yellow(p);
    c = mix(c, INK, bowAt(p - vec2(0.1, 0.0), vec2(0.0, 0.42), 0.55, 0.036, 0.72));
    // The shades slide down into place.
    float drop = 1.3 * exp(-t * 2.4); vec2 q = p - vec2(0.0, 0.43 + drop);
    float glass = max(boxAt(q, vec2(-0.31, 0.0), vec2(0.27, 0.17), 0.10), boxAt(q, vec2(0.31, 0.0), vec2(0.27, 0.17), 0.10)), frame = max(glass, boxAt(q, vec2(0.0, 0.10), vec2(0.95, 0.045), 0.02));
    vec3 g = mix(vec3(0.02, 0.02, 0.05), vec3(0.20, 0.13, 0.42), smoothstep(0.15, -0.2, q.y)); float gleam = exp(-pow((q.x + q.y * 0.7 - (fract(t * 0.2) * 5.0 - 2.2)) * 9.0, 2.0));
    c = mix(c, vec3(0.02), frame); c = mix(c, g + vec3(0.9, 0.95, 1.0) * gleam, glass * 0.98);
    for (int i = 0; i < 2; i++) c = mix(c, vec3(1.0), 0.5 * glass * lineAt(q, vec2(i == 0 ? -0.46 : 0.16, 0.10), vec2(i == 0 ? -0.38 : 0.24, 0.10), 0.018));
    return c;
  }
  vec3 winkFace(vec2 p, float t) {
    p = spin(p - vec2(0.0, 0.1), 0.11 * sin(t * 1.6)) + vec2(0.0, 0.1); vec3 c = blush(yellow(p), p, 0.5); float wink = smoothstep(0.2, 0.6, sin(t * 1.6));
    c = laugh(c, p, 0.13, 0.46, 0.36);
    vec2 q = p - vec2(0.10 + 0.05 * sin(t * 3.0), -0.17); float tongue = max(boxAt(q, vec2(0.0, 0.0), vec2(0.155, 0.17), 0.15), 0.0); c = mix(c, vec3(0.98, 0.34, 0.42), tongue); c = mix(c, vec3(0.78, 0.18, 0.27), tongue * lineAt(q, vec2(0.0, 0.12), vec2(0.0, -0.06), 0.012));
    c = mix(c, INK, ovalAt(p, vec2(-0.29, 0.45), vec2(0.105, 0.18)) ); c = mix(c, vec3(1.0), ovalAt(p, vec2(-0.26, 0.52), vec2(0.034, 0.045)));
    float open2 = ovalAt(p, vec2(0.29, 0.45), vec2(0.105, 0.18)) * (1.0 - wink), shut2 = max(lineAt(p, vec2(0.17, 0.53), vec2(0.40, 0.45), 0.032), lineAt(p, vec2(0.17, 0.37), vec2(0.40, 0.45), 0.032)) * wink;
    return mix(c, INK, max(open2, shut2));
  }
  vec3 boomFace(vec2 p, float t) {
    float shake = 0.014 * sin(t * 7.0); vec2 q = p + vec2(shake, 0.0); vec3 c = yellow(q);
    float lid = 0.60 + 0.035 * sin(q.x * 21.0) + 0.02 * sin(q.x * 47.0);
    vec3 sky = mix(vec3(0.10, 0.04, 0.22), vec3(0.45, 0.10, 0.28), smoothstep(1.0, 0.5, p.y));
    c = mix(c, sky, edge(lid - q.y)); c = mix(c, vec3(1.0, 0.45, 0.08), edge(abs(q.y - lid) - 0.022));
    // The cloud: puffs that swell and turn from white-hot to pink.
    for (int i = 0; i < 16; i++) { float n = float(i), k = fract(t * 0.18 + rand(n)), up = 0.56 + 0.44 * k; vec2 at = vec2((rand(n + 5.0) - 0.5) * (0.42 + 1.25 * k * k), up); float r = 0.07 + 0.16 * sin(k * 2.8); vec3 puff = mix(vec3(1.0, 0.97, 0.72), mix(vec3(1.0, 0.62, 0.16), vec3(0.96, 0.42, 0.50), k), smoothstep(0.0, 0.7, k)); c = mix(c, puff * (0.86 + 0.24 * smoothstep(-r, r, p.y - at.y)), ovalAt(p, at, vec2(r)) * step(lid - 0.05, p.y) * (1.0 - k * k)); }
    for (int i = 0; i < 2; i++) { vec2 e = vec2(i == 0 ? -0.29 : 0.29, 0.30); c = mix(c, INK, ovalAt(q, e, vec2(0.172, 0.182))); c = mix(c, vec3(1.0), ovalAt(q, e, vec2(0.15, 0.16))); c = mix(c, INK, ovalAt(q, e + 0.014 * vec2(sin(t * 6.0), cos(t * 7.0)), vec2(0.05))); }
    return mix(c, vec3(0.36, 0.06, 0.05), ovalAt(q, vec2(0.0, -0.10), vec2(0.13, 0.15 + 0.03 * sin(t * 6.0))));
  }
  vec3 partyFace(vec2 p, float t) {
    vec2 q = spin(p - vec2(0.0, 0.1), 0.10 * sin(t * 1.5)) + vec2(0.0, 0.1); vec3 c = blush(yellow(q), q, 0.5);
    for (int i = 0; i < 2; i++) { float x = i == 0 ? -0.30 : 0.30; c = mix(c, INK, edge(abs(length(q - vec2(x, 0.33)) - 0.13) - 0.032) * step(0.36, q.y)); }
    // A paper horn that rolls out and back.
    float out2 = 0.18 + 0.40 * abs(sin(t * 0.75)); float horn = lineAt(q, vec2(0.02, -0.03), vec2(0.02 + out2, -0.10), 0.062); vec3 stripes = mix(vec3(0.15, 0.55, 1.0), vec3(1.0), step(0.5, fract((q.x + q.y * 0.3) * 5.0))); c = mix(c, stripes, horn); c = mix(c, vec3(1.0, 0.25, 0.5), ovalAt(q, vec2(0.05 + out2, -0.10), vec2(0.10))); c = mix(c, vec3(1.0, 0.7, 0.85), ovalAt(q, vec2(0.05 + out2, -0.10), vec2(0.052)));
    c = mix(c, INK, ovalAt(q, vec2(0.0, -0.02), vec2(0.055)));
    vec2 h = spin(q - vec2(-0.12, 0.66), -0.26); float cone = edge(abs(h.x) - 0.34 * (1.0 - (h.y + 0.02) / 0.42)) * step(-0.02, h.y); c = mix(c, mix(vec3(0.95, 0.16, 0.50), vec3(0.20, 0.85, 0.80), step(0.5, fract((h.y + h.x * 0.45) * 7.0))), cone); c = mix(c, vec3(1.0, 0.92, 0.3), max(ovalAt(h, vec2(0.0, 0.40), vec2(0.075)), lineAt(h, vec2(-0.33, 0.0), vec2(0.33, 0.0), 0.034)));
    for (int i = 0; i < 22; i++) { float n = float(i), k = fract(t * (0.07 + 0.05 * rand(n)) + rand(n + 2.0)); vec2 at = vec2(rand(n + 7.0) * 2.0 - 1.0 + 0.06 * sin(t * 3.0 + n), 1.05 - 1.6 * k), b = spin(p - at, t * 2.0 * (rand(n + 1.0) - 0.5) + n); vec3 hue = 0.55 + 0.45 * cos(6.2832 * (rand(n + 4.0) + vec3(0.0, 0.33, 0.67))); c = mix(c, hue, boxAt(b, vec2(0.0), vec2(0.036, 0.017) * vec2(1.0, 0.4 + 0.6 * abs(sin(t * 1.5 + n))), 0.003)); }
    return c;
  }
  float zed(vec2 p, float s) { p /= s; return max(max(lineAt(p, vec2(-0.5, 0.5), vec2(0.5, 0.5), 0.12), lineAt(p, vec2(0.5, 0.5), vec2(-0.5, -0.5), 0.12)), lineAt(p, vec2(-0.5, -0.5), vec2(0.5, -0.5), 0.12)); }
  vec3 sleepFace(vec2 p, float t) {
    float breath = sin(t * 1.5); vec2 q = p - vec2(0.0, 0.02 * breath); vec3 c = blush(skin(q, vec3(0.98, 0.80, 0.34), vec3(0.52, 0.40, 0.62)), q, 0.4);
    c = mix(c, INK, max(bowAt(q, vec2(-0.31, 0.42), 0.14, 0.03, 1.05), bowAt(q, vec2(0.31, 0.42), 0.14, 0.03, 1.05)));
    c = mix(c, vec3(0.33, 0.07, 0.07), ovalAt(q, vec2(0.0, 0.0), vec2(0.085 + 0.02 * breath, 0.075 + 0.035 * breath)));
    // The bubble grows with every breath.
    float R = 0.13 + 0.09 * breath; vec2 b = q - vec2(0.10 + R * 0.8, 0.13 + R * 0.35); float bub = edge(length(b) - R); c = mix(c, vec3(0.70, 0.90, 1.0), bub * (0.35 + 0.5 * smoothstep(R * 0.5, R, length(b)))); c = mix(c, vec3(1.0), 0.9 * ovalAt(b, vec2(-0.35, 0.4) * R, vec2(0.18, 0.12) * R));
    for (int i = 0; i < 3; i++) { float k = fract(t * 0.24 + float(i) / 3.0); vec2 at = vec2(0.36 + 0.34 * k + 0.05 * sin(k * 9.0), 0.40 + 0.52 * k); c = mix(c, vec3(1.0), zed(p - at, 0.09 + 0.15 * k) * sin(k * 3.1416)); }
    return c;
  }
  float seven(vec2 p) { return max(lineAt(p, vec2(-0.10, 0.14), vec2(0.10, 0.14), 0.030), lineAt(p, vec2(0.10, 0.14), vec2(-0.03, -0.15), 0.030)); }
  vec3 reel(vec2 p, float at) {
    // Sevens, cherries and bars go by, about one a second. Each is a few plain shapes, so a spot never blinks three times in a second.
    float y = p.y + at, n = floor(y / 0.44 + 0.5); vec2 q = vec2(p.x, y - n * 0.44); float which = mod(n, 3.0); vec3 c = vec3(1.0, 0.98, 0.92) * (1.0 - 0.45 * smoothstep(0.08, 0.24, abs(p.y)));
    if (which < 0.5) return mix(c, vec3(0.90, 0.05, 0.10), seven(q));
    if (which < 1.5) { c = mix(c, vec3(0.10, 0.50, 0.15), max(lineAt(q, vec2(-0.06, -0.03), vec2(0.03, 0.15), 0.012), lineAt(q, vec2(0.07, -0.05), vec2(0.03, 0.15), 0.012))); return mix(c, vec3(0.88, 0.04, 0.12), max(ovalAt(q, vec2(-0.065, -0.07), vec2(0.07)), ovalAt(q, vec2(0.075, -0.09), vec2(0.07)))); }
    return mix(c, vec3(0.12, 0.12, 0.55), boxAt(q, vec2(0.0), vec2(0.15, 0.085), 0.02));
  }
  vec3 jackpotFace(vec2 p, float t) {
    // The reels wait until the face is on, because popping in is a flash too.
    t = max(t, 0.0);
    float won = smoothstep(3.0, 3.2, t); vec2 q = p + vec2(0.012 * sin(t * 3.0), 0.0) * won * step(t, 6.0); vec3 c = yellow(q);
    // The rays stand still, and the coins are few, slow and of one color, so a spot never blinks more than three times in a second.
    c = mix(c, vec3(1.0, 0.95, 0.5), won * 0.35 * step(0.5, fract(atan(p.y - 0.2, p.x) * 3.82)));
    for (int i = 0; i < 2; i++) {
      vec2 e = vec2(i == 0 ? -0.31 : 0.31, 0.42); float stop2 = i == 0 ? 2.2 : 3.0, go = 0.44 * (t < stop2 ? (stop2 - t) * 0.42 + 0.05 * (stop2 - t) * (stop2 - t) : 0.0);
      c = mix(c, vec3(0.62, 0.36, 0.02), boxAt(q, e, vec2(0.27, 0.27), 0.08)); c = mix(c, vec3(1.0, 0.80, 0.25), boxAt(q, e, vec2(0.25, 0.25), 0.07)); c = mix(c, reel(q - e, go), boxAt(q, e, vec2(0.20, 0.215), 0.04));
      for (int j = 0; j < 8; j++) { float a = float(j) * 0.7854 + 0.39; vec2 b = e + 0.27 * clamp(vec2(cos(a), sin(a)) * 1.35, -0.93, 0.93); c = mix(c, mix(vec3(1.0, 0.35, 0.2), vec3(1.0, 1.0, 0.75), step(0.5, fract(t * 1.2 + float(j) * 0.5))), ovalAt(q, b, vec2(0.02))); }
    }
    c = laugh(c, q, 0.05, 0.44, 0.22 + 0.16 * won);
    for (int i = 0; i < 8; i++) { float n = float(i), k = fract(t * 0.12 + n / 8.0), out2 = won * smoothstep(0.05, 0.2, k); vec2 at = vec2((fract(n * 0.618) - 0.5) * 2.3 * k, -0.02 + 1.1 * k - 1.55 * k * k); c = mix(c, vec3(0.80, 0.50, 0.04), out2 * ovalAt(p, at, vec2(0.07 * max(abs(cos(t + n)), 0.15), 0.07))); }
    return c;
  }
  vec3 cowboyFace(vec2 p, float t) {
    float tip = 0.10 * smoothstep(0.3, 0.8, sin(t * 1.1)); vec3 c = blush(yellow(p), p, 0.35); float b = blinkAt(t, 2.7);
    c = mix(c, INK, max(ovalAt(p, vec2(-0.28, 0.27), vec2(0.085, 0.145 * b)), ovalAt(p, vec2(0.28, 0.27), vec2(0.085, 0.145 * b))));
    c = mix(c, INK, bowAt(p, vec2(0.05, 0.36), 0.52, 0.034, 0.80)); c = mix(c, vec3(0.86, 0.72, 0.42), lineAt(p, vec2(0.38, -0.02), vec2(0.62 + 0.02 * sin(t * 5.0), 0.05 + 0.05 * sin(t * 5.0)), 0.016));
    vec2 h = spin(p - vec2(0.0, 0.58), 0.05 * sin(t * 1.1)) - vec2(0.0, tip); vec3 felt = mix(vec3(0.62, 0.36, 0.16), vec3(0.36, 0.18, 0.07), smoothstep(0.35, -0.1, h.y));
    float crown = edge(max(abs(h.x) - 0.42 + 0.20 * h.y, max(-h.y, h.y - 0.44 + 0.10 * exp(-h.x * h.x * 40.0)))); c = mix(c, felt * 1.08, crown); c = mix(c, vec3(0.80, 0.16, 0.12), crown * edge(abs(h.y - 0.09) - 0.05)); c = mix(c, vec3(1.0, 0.84, 0.3), ovalAt(h, vec2(0.0, 0.09), vec2(0.055)));
    float curl = h.y - 0.20 * h.x * h.x + 0.02; return mix(c, felt * (0.9 + 0.5 * smoothstep(-0.07, 0.05, curl)), edge(max(abs(curl) - 0.065 * (1.0 - 0.5 * h.x * h.x), abs(h.x) - 1.0)));
  }
  vec3 alienFace(vec2 p, float t) {
    vec3 c = skin(p, vec3(0.62, 1.0, 0.42), vec3(0.06, 0.48, 0.30)); float b = blinkAt(t, 4.3);
    c = mix(c, vec3(0.10, 0.45, 0.22), 0.35 * max(ovalAt(p, vec2(-0.62, 0.55), vec2(0.09, 0.07)), max(ovalAt(p, vec2(0.66, 0.40), vec2(0.07, 0.055)), ovalAt(p, vec2(0.50, 0.70), vec2(0.05, 0.04)))));
    for (int i = 0; i < 2; i++) { float s = i == 0 ? -1.0 : 1.0; vec2 e = spin(p - vec2(0.35 * s, 0.36), 0.52 * s); float eye = ovalAt(e, vec2(0.0), vec2(0.27, 0.165 * b)); vec3 deep = mix(vec3(0.01, 0.01, 0.05), vec3(0.18, 0.05, 0.42), smoothstep(0.1, -0.16, e.y)); vec2 st = floor((e + t * 0.012) * 34.0); deep += step(0.93, fract(sin(dot(st, vec2(12.99, 78.23))) * 43758.5)) * 0.8 * (0.5 + 0.5 * sin(t * 1.2 + st.x)); c = mix(c, deep, eye); c = mix(c, vec3(1.0), eye * ovalAt(e, vec2(-0.09 * s, 0.07), vec2(0.05, 0.028))); }
    c = mix(c, vec3(0.03, 0.22, 0.12), bowAt(p, vec2(0.0, 0.12), 0.20, 0.022, 0.75)); c = mix(c, vec3(0.03, 0.22, 0.12), max(ovalAt(p, vec2(-0.035, 0.10), vec2(0.012, 0.02)), ovalAt(p, vec2(0.035, 0.10), vec2(0.012, 0.02))));
    // A beam sweeps by, and rings of light go up.
    return c + vec3(0.25, 1.0, 0.65) * 0.32 * exp(-pow((p.y - (fract(t * 0.35) * 2.2 - 0.8)) * 9.0, 2.0));
  }
  vec3 rockerFace(vec2 p, float t) {
    p = spin(p - vec2(0.0, 0.0), 0.06 * sin(t * 2.4)); vec3 c = blush(yellow(p), p, 0.25);
    float side = edge(abs(abs(p.x) - 0.80) - 0.13 + 0.10 * smoothstep(0.3, -0.12, p.y)) * step(-0.10, p.y); vec3 black = mix(vec3(0.03, 0.03, 0.05), vec3(0.22, 0.24, 0.40), 0.7 * exp(-pow((p.y - 0.80 - 0.12 * sin(p.x * 4.0)) * 9.0, 2.0)));
    float wave = 0.62 + 0.10 * sin(p.x * 3.4 + 0.6) + 0.05 * sin(p.x * 9.0); c = mix(c, black, max(side, edge(wave - p.y)));
    vec2 k = p - vec2(0.16, 0.56 + 0.012 * sin(t * 4.8)); c = mix(c, vec3(0.03, 0.03, 0.05), bowAt(vec2(k.x, k.y), vec2(-0.06, 0.12), 0.17, 0.034, 1.5));
    float lens = max(ovalAt(p, vec2(-0.30, 0.34), vec2(0.235, 0.185)), ovalAt(p, vec2(0.30, 0.34), vec2(0.235, 0.185))), rim = max(max(ovalAt(p, vec2(-0.30, 0.34), vec2(0.275, 0.225)), ovalAt(p, vec2(0.30, 0.34), vec2(0.275, 0.225))), boxAt(p, vec2(0.0, 0.42), vec2(0.85, 0.028), 0.01));
    c = mix(c, vec3(0.98, 0.76, 0.22) * (0.8 + 0.4 * sin(p.x * 20.0 + t * 3.0)), rim); c = mix(c, mix(vec3(0.55, 0.20, 0.03), vec3(0.98, 0.62, 0.16), smoothstep(0.52, 0.16, p.y)) + 0.5 * exp(-pow((p.x + p.y - (fract(t * 0.3) * 4.0 - 1.8)) * 10.0, 2.0)), lens);
    float curl = 0.05 * sin(t * 2.1); c = mix(c, INK, max(lineAt(p, vec2(-0.24, -0.09), vec2(0.10, -0.07), 0.032), lineAt(p, vec2(0.10, -0.07), vec2(0.30, 0.02 + curl), 0.032)));
    for (int i = 0; i < 4; i++) { float n = float(i), u = fract(t * 0.22 + n * 0.25); vec2 at = vec2(-0.75 + 1.5 * rand(n + floor(t * 0.22 + n * 0.25)), -0.2 + 1.1 * u); vec2 q = p - at; c = mix(c, vec3(0.75, 0.10, 0.85), 0.9 * sin(u * 3.1416) * max(ovalAt(q, vec2(0.0), vec2(0.042, 0.032)), max(lineAt(q, vec2(0.036, 0.0), vec2(0.036, 0.15), 0.009), lineAt(q, vec2(0.036, 0.15), vec2(0.09, 0.11), 0.013)))); }
    return c;
  }
  vec3 meltFace(vec2 p, float t) {
    // It is 115 degrees out, and everything slides.
    float hot = smoothstep(0.5, 6.0, t), sag = hot * (0.10 * sin(p.x * 5.0 + 1.0) + 0.07 * sin(p.x * 11.0) + 0.16) * smoothstep(0.9, -0.4, p.y); vec2 q = vec2(p.x + 0.02 * sin(p.y * 14.0 + t * 3.0) * hot, p.y + sag); vec3 c = mix(yellow(q), skin(q, vec3(1.0, 0.70, 0.18), vec3(0.98, 0.32, 0.05)), hot);
    float drip = 0.0; for (int i = 0; i < 7; i++) { float n = float(i), x = -0.75 + n * 0.25, k = fract(t * 0.13 + rand(n)); drip = max(drip, lineAt(p, vec2(x, 0.95), vec2(x, 0.80 - 0.75 * k * hot), 0.030 + 0.02 * rand(n)) + ovalAt(p, vec2(x, 0.80 - 0.75 * k * hot), vec2(0.055, 0.07))); }
    c = mix(c, c * vec3(1.0, 1.12, 1.2) + 0.10, clamp(drip, 0.0, 1.0) * hot * 0.8);
    c = mix(c, INK, max(ovalAt(q, vec2(-0.30, 0.46), vec2(0.09, 0.15)), ovalAt(q, vec2(0.30, 0.40 - 0.05 * hot), vec2(0.09, 0.15)))); c = mix(c, INK, bowAt(q, vec2(0.0, 0.34), 0.50, 0.035, 0.95));
    for (int i = 0; i < 3; i++) { float n = float(i), k = fract(t * 0.4 + n * 0.37); vec2 at = vec2(i == 0 ? -0.62 : i == 1 ? 0.60 : 0.40, 0.62 - 0.6 * k); vec2 s = p - at; c = mix(c, vec3(0.55, 0.85, 1.0), hot * (1.0 - k) * ovalAt(vec2(s.x * (1.0 + max(s.y, 0.0) * 9.0), s.y), vec2(0.0), vec2(0.045, 0.065))); }
    return c;
  }
  vec3 face(float which, vec2 p, float t) {
    if (which < 0.5) return smileFace(p, t); if (which < 1.5) return loveFace(p, t); if (which < 2.5) return coolFace(p, t); if (which < 3.5) return winkFace(p, t);
    if (which < 4.5) return boomFace(p, t); if (which < 5.5) return partyFace(p, t); if (which < 6.5) return sleepFace(p, t); if (which < 7.5) return jackpotFace(p, t);
    if (which < 8.5) return cowboyFace(p, t); if (which < 9.5) return alienFace(p, t); if (which < 10.5) return rockerFace(p, t); return meltFace(p, t);
  }
`;var s0=["chevrons","nebula","sky","bubbles","petals","suits","ribbons","words","stands","shards","glow"],l0=`
  uniform sampler2D uBoard; uniform vec4 uWords;
  #define TAP(at) texture2D(uBoard, at, -1.0)
  float h21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float soft2(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h21(i), h21(i + vec2(1.0, 0.0)), f.x), mix(h21(i + vec2(0.0, 1.0)), h21(i + vec2(1.0)), f.x), f.y); }
  float clouds(vec2 p) { return soft2(p) * 0.52 + soft2(p * 2.1 + 3.7) * 0.27 + soft2(p * 4.3 + 9.1) * 0.14 + soft2(p * 8.7 + 1.3) * 0.07; }
  vec3 rainbow(float x) { return 0.55 + 0.45 * cos(6.2832 * (x + vec3(0.0, 0.33, 0.67))); }
  float star5(vec2 p, float r) { float a = atan(p.x, p.y), k = 6.2832 / 5.0; a = mod(a + k * 0.5, k) - k * 0.5; vec2 q = length(p) * vec2(abs(sin(a)), cos(a)); return dot(q - vec2(0.0, r), normalize(vec2(0.72, 0.30))); }
  float heart(vec2 p) { p.y += 0.25; p.x = abs(p.x); if (p.y + p.x > 1.0) return length(p - vec2(0.25, 0.75)) - 0.3536; return sqrt(min(dot(p - vec2(0.0, 1.0), p - vec2(0.0, 1.0)), dot(p - 0.5 * max(p.x + p.y, 0.0), p - 0.5 * max(p.x + p.y, 0.0)))) * sign(p.x - p.y); }
  /** The four suits of a deck of cards. */
  float suit(vec2 p, float k) {
    if (k < 0.5) return heart(p * 1.05);
    if (k < 1.5) return (abs(p.x) * 1.25 + abs(p.y)) - 0.72;
    if (k < 2.5) return min(heart(vec2(p.x, -p.y + 0.12) * 1.1), max(abs(p.x) - 0.07 - 0.12 * max(0.0, -p.y - 0.35), abs(p.y + 0.55) - 0.28));
    vec2 q = vec2(abs(p.x), p.y); return min(min(length(q - vec2(0.27, -0.05)) - 0.25, length(p - vec2(0.0, 0.36)) - 0.25), max(abs(p.x) - 0.07, abs(p.y + 0.42) - 0.34));
  }
  vec3 show(vec2 m, vec2 size, float t) {
    vec2 s = m / size;
    #if SHOW == 0
      // Arrows of light that rush down the street.
      float v = m.x * 0.30 + abs(m.y) * 0.62 - t * 3.6, band = floor(v / 6.2832), line = smoothstep(0.72, 0.93, sin(v)), fine = smoothstep(0.90, 0.99, sin(v * 3.0 + 1.0)), side = smoothstep(0.24, 0.5, abs(s.y));
      vec3 base = mix(vec3(0.92, 0.02, 0.24), vec3(0.62, 0.05, 0.78), 0.5 + 0.5 * sin(m.x * 0.03 - t * 0.4)); base = mix(base, vec3(0.05, 0.45, 1.0), side * 0.75);
      return base * (0.72 + 0.28 * h21(vec2(band, 3.0))) + line * vec3(1.0, 0.94, 0.96) + fine * 0.35 * vec3(0.3, 0.95, 1.0);
    #endif
    #if SHOW == 1
      // A walk through deep space.
      vec2 p = vec2(m.x - t * 4.0, m.y) * 0.055; float a = clouds(p + vec2(t * 0.05, 0.0)), b = clouds(p * 1.4 + a * 2.4 + vec2(4.0, -t * 0.06)), c = clouds(p * 0.7 - b * 1.6 + 9.0);
      vec3 q = mix(vec3(0.01, 0.01, 0.09), vec3(0.42, 0.05, 0.62), smoothstep(0.35, 0.75, a)); q = mix(q, vec3(0.05, 0.34, 1.0), smoothstep(0.45, 0.85, b) * 0.85); q += vec3(1.0, 0.36, 0.10) * pow(smoothstep(0.42, 0.88, c), 2.2) * 1.5; q += vec3(1.0, 0.75, 0.55) * pow(smoothstep(0.62, 0.9, b * a * 1.8), 3.0);
      for (float k = 1.0; k < 3.5; k++) { vec2 g = vec2(m.x - t * 0.9 * k, m.y) * (0.75 / k), i = floor(g); float r = h21(i + k * 7.0); q += (0.7 + 0.3 * sin(t * 2.0 + r * 40.0)) * smoothstep(0.17, 0.02, length(fract(g) - 0.5 - 0.3 * (vec2(r, h21(i + 5.0)) - 0.5))) * step(0.86, r) * vec3(0.9, 0.95, 1.0); }
      return q;
    #endif
    #if SHOW == 2
      // Open sky between two rows of balloons.
      float edge = 0.17 + 0.05 * sin(m.x * 0.055 - t * 0.5), cloud = smoothstep(0.46, 0.72, clouds(vec2(m.x - t * 3.0, m.y * 1.3) * 0.075));
      vec3 sky = mix(mix(vec3(0.05, 0.22, 0.86), vec3(0.20, 0.52, 1.0), s.y + 0.5), vec3(1.0), cloud);
      vec2 g = vec2(m.x * 0.26 - t * 0.9, abs(m.y) * 0.42); g.x += 0.5 * mod(floor(g.y), 2.0); vec2 f = fract(g) - 0.5; float puff = sqrt(max(0.0, 1.0 - dot(f, f) * 2.6));
      vec3 skin = (m.y > 0.0 ? vec3(0.42, 0.95, 0.10) : vec3(0.42, 0.12, 1.0)) * (0.25 + 0.95 * puff) + pow(puff, 14.0) * 0.5;
      return mix(sky, skin, smoothstep(edge - 0.012, edge + 0.012, abs(s.y)));
    #endif
    #if SHOW == 3
      // Glass balls that drift by, some near and some far.
      vec3 c = mix(vec3(0.01, 0.02, 0.16), vec3(0.03, 0.10, 0.42), s.y + 0.5);
      for (float k = 0.0; k < 4.0; k++) {
        float z = 0.055 + k * 0.035; vec2 g = vec2(m.x - t * (2.4 - k * 0.35), m.y + sin(t * 0.3 + k) * 2.0) * z + k * 5.3, i = floor(g); float r = h21(i + k * 3.1), big = 0.20 + 0.26 * h21(i + 8.0); vec2 f = fract(g) - 0.5 - (0.5 - big) * 0.9 * (vec2(r, h21(i + 2.0)) * 2.0 - 1.0); float d = length(f) / big;
        if (d < 1.0 && r > 0.22) { vec3 tone = mix(vec3(0.25, 0.85, 1.0), mix(vec3(1.0), vec3(0.45, 0.35, 1.0), step(0.6, r)), step(0.45, r)); float light = 0.22 + 0.75 * pow(d, 3.0) + 0.9 * smoothstep(0.34, 0.12, length(f / big - vec2(-0.35, 0.35))); c = mix(c, tone * light, smoothstep(1.0, 0.94, d) * 0.92); }
      }
      return c;
    #endif
    #if SHOW == 4
      // Leaves of fire on the wind.
      vec3 c = mix(vec3(0.42, 0.07, 0.01), vec3(1.0, 0.42, 0.05), clouds(vec2(m.x - t * 2.0, m.y) * 0.09));
      for (float k = 0.0; k < 5.0; k++) {
        float z = 0.10 + k * 0.045; vec2 g = vec2(m.x - t * (1.1 + k * 0.03), m.y + sin(m.x * 0.04 + t * 0.6 + k * 2.0) * 2.5) * z + k * 3.7, i = floor(g); float r = h21(i + k), a = r * 6.2832 + t * (r - 0.5) * 1.1; vec2 f = fract(g) - 0.5; f = mat2(cos(a), sin(a), -sin(a), cos(a)) * f;
        float leaf = length(vec2(f.x, f.y * (1.9 + 0.8 * sin(t * 1.2 + r * 9.0)))) - 0.36; vec3 tone = mix(vec3(1.0, 0.75, 0.12), mix(vec3(1.0, 0.30, 0.03), vec3(0.75, 0.05, 0.03), step(0.66, r)), step(0.33, r)); c = mix(c, tone * (0.7 + 0.25 * smoothstep(0.03, 0.0, abs(f.y)) + 0.3 * f.x), smoothstep(0.02, -0.02, leaf));
      }
      return c;
    #endif
    #if SHOW == 5
      // Hearts, diamonds, spades and clubs in neon.
      float w = 11.0; vec2 g = vec2(m.x - t * 2.6, m.y) / w + 0.5, i = floor(g), f = (fract(g) - 0.5) * 2.15; float k = mod(i.x + i.y * 2.0, 4.0), d = suit(f.yx * vec2(1.0, -1.0), k), beat = 0.65 + 0.35 * sin(t * 1.5 - i.x * 0.9);
      vec3 tone = k < 0.5 ? vec3(1.0, 0.08, 0.30) : k < 1.5 ? vec3(1.0, 0.60, 0.05) : k < 2.5 ? vec3(0.15, 0.65, 1.0) : vec3(0.35, 1.0, 0.35), c = vec3(0.03, 0.0, 0.07) + vec3(0.30, 0.0, 0.42) * (smoothstep(0.46, 0.5, abs(fract(g.x) - 0.5)) + smoothstep(0.46, 0.5, abs(fract(g.y) - 0.5))) * 0.8;
      return c + tone * beat * (exp(-abs(d) * 9.0) * 0.9 + smoothstep(0.07, 0.03, abs(d)) * 0.9) + tone * 0.22 * step(d, 0.0) + vec3(1.0) * smoothstep(0.03, 0.0, abs(d)) * 0.7 * beat;
    #endif
    #if SHOW == 6
      // Silk ribbons on black.
      vec3 c = vec3(0.01, 0.0, 0.05);
      for (float k = 0.0; k < 7.0; k++) { float y = (sin(m.x * (0.028 + k * 0.006) - t * (0.38 + k * 0.06) + k * 1.9) * 0.33 + sin(m.x * 0.071 + t * 0.4 + k * 4.0) * 0.10) * size.y, wide = 1.1 + 1.5 * (0.5 + 0.5 * sin(m.x * 0.05 + k * 2.3 + t)), d = abs(m.y - y); c += rainbow(k * 0.11 + m.x * 0.0022 - t * 0.05 + 0.78) * (exp(-d * d / (wide * wide)) * 0.8 + 0.20 * exp(-d * 0.35)); }
      return c;
    #endif
    #if SHOW == 7
      // The town's name flies by over a sunburst.
      float every = 92.0, x = m.x - t * 5.0, r = length(vec2(mod(x, every) - every * 0.5, m.y)), a = atan(m.y, mod(x, every) - every * 0.5), ray = step(0.5, fract(a * 16.0 / 6.2832 + t * 0.12)); vec3 c = mix(vec3(0.42, 0.02, 0.42), vec3(0.95, 0.18, 0.10), mix(0.5, ray, smoothstep(5.0, 13.0, r))) * (0.45 + 0.55 * smoothstep(40.0, 4.0, r));
      // It reads for people who look down the street, so each line runs across it.
      vec2 whole = vec2(textureSize(uBoard, 0)); float shape = uWords.z * whole.x / max(uWords.w * whole.y, 0.001); vec2 f = vec2(m.y / (size.y * 0.90) + 0.5, 0.5 - (mod(x, every) - every * 0.5) / (size.y * 0.90) * shape); if (uWords.z > 0.0 && f.x > 0.0 && f.x < 1.0 && f.y > 0.0 && f.y < 1.0) { vec4 w = TAP(vec2(uWords.x + f.x * uWords.z, 1.0 - (uWords.y + (1.0 - f.y) * uWords.w))); c = mix(c, w.rgb / max(w.a, 0.02), smoothstep(0.2, 0.6, w.a)); }
      return c;
    #endif
    #if SHOW == 8
      // Through the stadium's tall doors: the field, the stands, and a torch.
      float y = s.y + 0.5; vec3 c = mix(vec3(0.02, 0.03, 0.05), vec3(0.10, 0.13, 0.19), y);
      float row = m.y * 1.1 - abs(m.x) * 0.05; c += step(0.62, h21(floor(vec2(m.x * 1.4, row)))) * mix(vec3(0.62, 0.66, 0.74), vec3(0.2, 0.22, 0.28), h21(floor(vec2(m.x * 1.4, row)) + 4.0)) * smoothstep(0.24, 0.30, y) * (1.0 - smoothstep(0.62, 0.80, y)) * (0.35 + 0.65 * step(0.996, h21(floor(vec2(m.x * 1.4, row)) + floor(t * 2.5))) * 3.0);
      c = mix(c, mix(vec3(0.05, 0.42, 0.13), vec3(0.09, 0.62, 0.20), step(0.5, fract(m.x / 9.0))) + step(0.94, fract(m.x / 4.5)) * 0.4, 1.0 - smoothstep(0.17, 0.20, y)); c += vec3(0.75, 0.88, 1.0) * exp(-abs(y - 0.86) * 26.0) * (0.55 + 0.45 * step(0.4, fract(m.x / 3.2)));
      float flame = exp(-pow(m.x / (2.2 + 0.7 * sin(t * 7.0 + m.y)), 2.0)) * smoothstep(0.55, 0.62, y) * (1.0 - smoothstep(0.66, 0.88, y + 0.04 * sin(t * 9.0))); c = mix(c, vec3(0.16, 0.17, 0.20), step(abs(m.x), 2.6 - 1.4 * y) * step(y, 0.58)); return c + vec3(1.0, 0.55, 0.16) * flame * 1.6;
    #endif
    #if SHOW == 9
      // Silver blades that turn in a black wind, with the city's name.
      vec2 p = m * 0.055; float a = clouds(p * vec2(0.6, 1.0) + vec2(-t * 0.18, 0.0)), k = p.x * 1.3 + p.y * 2.2 - t * 0.35 + a * 1.2, blade = abs(fract(k) - 0.5) * 2.0; vec3 c = mix(vec3(0.015, 0.018, 0.03), vec3(0.72, 0.78, 0.90), pow(blade, 5.0)) + vec3(0.25, 0.32, 0.55) * pow(max(0.0, sin(m.x * 0.06 - t * 1.3)), 8.0) * 0.7;
      vec2 whole = vec2(textureSize(uBoard, 0)); float shape = uWords.z * whole.x / max(uWords.w * whole.y, 0.001); vec2 f = vec2(m.x / (size.x * 0.66) + 0.5, m.y / (size.x * 0.66) * shape + 0.5); if (uWords.z > 0.0 && f.x > 0.0 && f.x < 1.0 && f.y > 0.0 && f.y < 1.0) { vec4 w = TAP(vec2(uWords.x + f.x * uWords.z, 1.0 - (uWords.y + (1.0 - f.y) * uWords.w))); c = mix(c * (1.0 - 0.6 * smoothstep(0.02, 0.4, w.a)), vec3(1.05), smoothstep(0.2, 0.6, w.a)); }
      return c;
    #endif
    #if SHOW == 10
    // A clear roof with the lights on under it.
    float r = length(s) * 2.0, net = smoothstep(0.42, 0.5, abs(fract(m.x / 8.0) - 0.5)) + smoothstep(0.42, 0.5, abs(fract(m.y / 8.0) - 0.5));
    return mix(vec3(0.62, 0.74, 1.0), vec3(0.42, 0.36, 0.95), 0.5 + 0.5 * sin(t * 0.25 + r * 2.0)) * (0.50 - 0.30 * r * r) * (1.0 - 0.35 * min(net, 1.0)) * (0.88 + 0.12 * soft2(m * 0.12 + t * 0.1));
    #endif
  }
`;function v0(v,oe,U=()=>{}){let _=new ve(new Fe().setAttribute("position",new ze([-1,-1,0,3,-1,0,-1,3,0],3))),O=new Xe,ee=new t0;_.frustumCulled=!1,O.add(_);let Y=new Map,ae=[],Q=(H,B,te)=>{let b=Y.get(H);if(b)return b;b={ready:!1,material:new he({defines:{SHOW:s0.indexOf(H)},depthTest:!1,depthWrite:!1,uniforms:{uBoard:{value:v},uWords:{value:new Ye},uSize:{value:new le},uTime:oe},vertexShader:"varying vec2 vAt; void main() { vAt = position.xy * 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`${l0} uniform vec2 uSize; uniform float uTime; varying vec2 vAt; void main() { gl_FragColor = vec4(min(show(vAt * uSize, uSize, uTime), vec3(4.0)), 1.0); }`})},Y.set(H,b);let L=b,$=B.getRenderTarget();return B.setRenderTarget(te),B.compileAsync(new ve(_.geometry,b.material),ee,O).catch(()=>{}).then(()=>{L.ready=!0,U()}),B.setRenderTarget($),b};return{add(H,B){let te=Math.min(B?1024:2048,Math.max(64,Math.round(H.wide/(B?.4:.2)))),b=new Je(te,Math.max(32,Math.round(te*H.high/H.wide)),{type:Ge,depthBuffer:!1,minFilter:Ie,magFilter:_e,generateMipmaps:!0}),L={program:H,target:b,seen:!1};return ae.push(L),{texture:b.texture,saw:()=>{L.seen=!0}}},play(H){let B=H.getRenderTarget(),te=H.autoClear,b=!1;for(let L of ae){if(!L.seen)continue;L.seen=!1;let{shows:$,wide:Re,high:Ce,hold:He,words:fe}=L.program,re=oe.value/He,ne=Math.floor(re)%$.length,N=re-Math.floor(re),P=$.length>1?Math.max(0,(N-.93)/.07):0,qe=Q($[ne],H,L.target),X=P>0||N>.4&&!b?Q($[(ne+1)%$.length],H,L.target):null,de=L.target.width,ie=L.target.height,xe=Math.round(de*P);X&&!X.ready&&(b=!0),H.autoClear=!1,qe.ready&&(L.shown!==$[ne]||L.board!==v.version)&&(L.shown=$[ne],L.board=v.version,U());for(let[ge,me,Ee]of[[qe,xe,de],[X,0,xe]]){if(!ge?.ready||Ee<=me)continue;let ye=ge.material.uniforms;ye.uSize.value.set(Re,Ce),ye.uWords.value.fromArray(fe??[0,0,0,0]),L.target.scissorTest=!0,L.target.scissor.set(me,0,Ee-me,ie),_.material=ge.material,H.setRenderTarget(L.target),H.render(O,ee)}}H.setRenderTarget(B),H.autoClear=te},dispose(){_.geometry.dispose();for(let H of Y.values())H.material.dispose();for(let H of ae)H.target.dispose()}}}var K=`
  uniform float uNight; uniform float uFar; uniform float uTime; varying float vDist;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
  float upTo(float x, float a, float b) { return floor(x) * (b - a) + clamp(fract(x) - a, 0.0, b - a); }
  float band(float x, float a, float b, float w) { w = max(w, 0.001); return (upTo(x + w * 0.5, a, b) - upTo(x - w * 0.5, a, b)) / w; }
  // Strong light carries further through the haze than a wall does.
  float reach() { return 1.0 - smoothstep(uFar * 0.6, uFar * 1.9, vDist); }
`,Z="vec4 mv = modelViewMatrix * vec4(p, 1.0); vDist = -mv.z; gl_Position = projectionMatrix * mv;",g0=`
  attribute vec2 aAt; varying vec2 vAt; varying float vDist;
  void main() { vAt = aAt; vec3 p = position; ${Z} }
`,y0=`
  ${K}
  uniform sampler2D uPicture; uniform vec2 uSize; uniform float uPower; uniform float uAdd; varying vec2 vAt;
  void main() {
    vec3 c = texture2D(uPicture, vAt / uSize + 0.5).rgb; float px = max(fwidth(vAt.x), fwidth(vAt.y));
    // Up close it is made of rows of tiny lights.
    vec2 dot2 = abs(fract(vAt / 0.16) - 0.5); c *= mix(1.0, 1.35 * smoothstep(0.55, 0.15, length(dot2)), 1.0 - smoothstep(0.03, 0.10, px));
    float much = uPower * mix(0.72, 1.0, uNight); gl_FragColor = uAdd > 0.5 ? vec4(c * much * uNight * reach(), 1.0) : vec4(c * much, reach());
  }
`,f0=`attribute vec2 aAt; varying vec2 vAt; varying vec3 vSpot; varying float vDist; void main() { vAt = aAt; vSpot = position; vec3 p = position; ${Z} }`,b0=`
  ${K}
  uniform sampler2D uPicture; uniform vec2 uSize; uniform vec3 uLeft[12]; uniform vec3 uRight[12]; uniform vec3 uAlong; uniform float uHigh; uniform float uHalf; uniform float uLong; varying vec2 vAt; varying vec3 vSpot;
  vec3 wallAt(float x, bool left) { float k = clamp(x / uLong + 0.5, 0.0, 0.999) * 12.0; vec3 a = vec3(0.0), b = vec3(0.0); int i = int(k), j = int(min(k + 1.0, 11.0)); for (int n = 0; n < 12; n++) { if (n == i) a = left ? uLeft[n] : uRight[n]; if (n == j) b = left ? uLeft[n] : uRight[n]; } return mix(a, b, smoothstep(0.6, 1.0, fract(k))); }
  void main() {
    vec3 eye = normalize(vSpot - cameraPosition); float down = max(-eye.y, 0.02), along = dot(eye, uAlong), across = dot(eye, cross(uAlong, vec3(0.0, 1.0, 0.0))), far = uHigh / down; vec3 c;
    // A polished floor is a little rough, so what it mirrors gets softer the farther away it is.
    vec2 at = vAt + vec2(along, across + 0.012 * (hash(floor(vAt / 1.5)) - 0.5)) * far; float soft = clamp(2.2 + log2(max(far, 1.0) / uHigh) * 0.8, 1.5, 6.0), side = smoothstep(0.94, 1.08, abs(at.y) / uHalf);
    c = textureLod(uPicture, vec2(at.x, clamp(at.y, -uHalf, uHalf)) / uSize + 0.5, soft).rgb * step(abs(at.x), uSize.x * 0.5);
    { float turn = abs(across) < 0.001 ? 0.001 : across, to = max((sign(turn) * uHalf - vAt.y) / turn, 0.0), up = to * down; vec3 w = wallAt(vAt.x + along * to, turn < 0.0); c = mix(c, w * 0.55 * (0.30 + 0.70 * smoothstep(12.0, 3.0, up)) * (1.0 - smoothstep(11.0, 19.0, up)) * (0.7 + 0.6 * smoothstep(0.2, 0.5, abs(fract((vAt.x + along * to) / 3.3) - 0.5))), side); }
    float shine = 0.21 + 0.62 * pow(1.0 - down, 3.5); vec2 tile = abs(fract(vAt / 3.0) - 0.5); float seam = smoothstep(0.5, 0.488, max(tile.x, tile.y));
    // And the plain light that falls on it from above.
    vec3 fall = textureLod(uPicture, vAt / uSize + 0.5, 6.0).rgb;
    gl_FragColor = vec4((c * shine * 0.80 + fall * 0.11 + (wallAt(vAt.x, true) * smoothstep(-0.2, -1.0, vAt.y / uHalf) + wallAt(vAt.x, false) * smoothstep(0.2, 1.0, vAt.y / uHalf)) * 0.07) * mix(0.55, 1.0, seam), 1.0) * uNight * reach();
  }
`,w0=`
  attribute vec2 aAt; attribute vec3 aHigh; attribute vec3 aColor;
  varying vec2 vAt; varying vec3 vHigh; varying vec3 vColor; varying vec3 vSpot; varying float vDist;
  void main() { vAt = aAt; vHigh = aHigh; vColor = aColor; vSpot = position; vec3 p = position; ${Z} }
`,A0=`
  ${K}
  varying vec2 vAt; varying vec3 vHigh; varying vec3 vColor; varying vec3 vSpot;
  /** What a look away from a wall would meet: lit towers across the street, the glow over the city, and the bright road below. */
  vec3 around(vec3 r) {
    float turn = atan(r.x, r.z) * 9.0, k = floor(turn), pick = hash(vec2(k, 3.0)), tall = 0.05 + 0.34 * pow(hash(vec2(k, 8.0)), 1.5), side = smoothstep(0.0, 0.10, fract(turn)) * smoothstep(1.0, 0.90, fract(turn));
    vec3 tone = pick < 0.40 ? vec3(1.0, 0.66, 0.26) : pick < 0.58 ? vec3(1.0, 0.24, 0.55) : pick < 0.74 ? vec3(0.42, 0.30, 1.0) : pick < 0.86 ? vec3(0.16, 0.68, 1.0) : vec3(1.0, 0.86, 0.66);
    vec3 c = vec3(0.020, 0.028, 0.070) + vec3(0.30, 0.15, 0.20) * exp(-abs(r.y) * 7.0); c += tone * side * (1.0 - smoothstep(tall - 0.02, tall, r.y)) * smoothstep(-0.30, 0.0, r.y) * (0.35 + 0.65 * step(0.4, fract(r.y * 46.0)));
    return c + mix(vec3(1.0, 0.52, 0.30), vec3(0.85, 0.30, 0.75), hash(vec2(k, 1.0))) * smoothstep(-0.02, -0.35, r.y) * 0.55;
  }
  /** Dark glass: small windows, some of them lit, and lines of light along its floors or up its walls. */
  vec3 glassWall(float tall, float px, float py) {
    float id = floor(tall * 2.0 + 0.5), col = vAt.x / 3.0, row = vAt.y / 3.4; vec2 cell = floor(vec2(col, row)); float near = 1.0 - smoothstep(0.35, 1.0, max(px / 3.0, py / 3.4)), busy = 0.24 + 0.30 * hash(vec2(floor(row / 3.0), id)), mood = hash(vec2(id, 2.0)), luck = hash(cell + id);
    float pane = band(col, 0.14, 0.86, px / 3.0) * band(row, 0.24, 0.80, py / 3.4);
    vec3 room = mix(vec3(1.0, 0.72, 0.42), mix(vec3(0.86, 0.92, 1.0), vec3(0.62, 0.48, 1.0), mood), step(0.42 + 0.35 * mood, hash(cell + 4.0))) * (0.22 + 0.95 * pow(hash(cell + 9.0), 1.6)), c = mix(vec3(0.014, 0.018, 0.042), vColor * 0.12, 0.4) * (0.6 + 0.8 * vAt.y / tall);
    c += pane * mix(mix(vec3(1.0, 0.76, 0.5), vec3(0.8, 0.72, 1.0), 0.5 * mood) * busy * 1.05, room * step(1.0 - busy, luck), near);
    // Each pane leans a tiny bit its own way, so what it mirrors breaks up like in a real front.
    vec3 n = normalize(cross(dFdx(vSpot), dFdy(vSpot))), eye = normalize(vSpot - cameraPosition); if (dot(n, eye) > 0.0) n = -n; vec2 lean = near * 0.05 * (vec2(hash(cell + 21.0), hash(cell + 34.0)) - 0.5); n = normalize(n + vec3(lean.x, lean.y, -lean.x)); float edge = 0.20 + 0.80 * pow(1.0 - abs(dot(n, eye)), 3.0);
    c += around(reflect(eye, n)) * edge * 1.30 * (0.35 + 0.65 * band(col, 0.06, 0.94, px / 3.0) * band(row, 0.08, 0.92, py / 3.4)) * (1.0 - 0.7 * pane * near * step(1.0 - busy, luck));
    if (vHigh.z < 1.5) c += vColor * (1.7 * band(vAt.x / 13.0, 0.0, 0.05, px / 13.0) + 0.5 * exp((vAt.y - tall) / 3.5)); else if (vHigh.z < 2.5) c += vColor * (1.35 * band(row / 2.0, 0.0, 0.055, py / 6.8) + 0.4 * exp((vAt.y - tall) / 4.0)); else c += vColor * 0.16 * exp((vAt.y - tall) / 6.0);
    return c;
  }
  void main() {
    float tall = vHigh.x, px = fwidth(vAt.x), py = fwidth(vAt.y), col = vAt.x / 2.5, row = vAt.y / 3.1;
    if (vHigh.z > 0.5) { gl_FragColor = vec4(glassWall(tall, px, py) * vHigh.y + mix(vColor, vec3(1.0, 0.45, 0.75), 0.6) * 0.16 * exp(-vAt.y / 8.0), uNight * reach()); return; }
    float pier = band(vAt.x / 17.5, 0.0, 0.13, px / 17.5), frieze = smoothstep(tall - 5.2, tall - 4.8, vAt.y), course = band(vAt.y / 26.4, 0.0, 0.03, py / 26.4);
    float pane = band(col, 0.27, 0.73, px / 2.5) * band(row, 0.14, 0.84, py / 3.1) * (1.0 - pier) * (1.0 - frieze) * smoothstep(4.0, 4.6, vAt.y);
    // Each lamp at the foot throws a cone up its own pier.
    float across = 0.5 + 0.5 * cos((vAt.x / 17.5 - 0.065) * 6.2832), up = exp(-vAt.y / max(12.0, tall * 0.40)), cone = mix(across * across, 0.75, smoothstep(0.0, 0.5, vAt.y / tall));
    float flood = 0.36 + 1.08 * up * (0.35 + 0.65 * cone) + 0.62 * exp((vAt.y - tall) / max(5.0, tall * 0.10)) * (0.55 + 0.45 * across);
    vec3 stone = vColor * flood * (1.0 + 0.22 * pier + 0.30 * course) * (0.95 + 0.05 * sin(vAt.x * 1.7) * sin(vAt.y * 2.3));
    // Shade beside each pier and under each line gives the wall some depth.
    stone *= 1.0 - 0.32 * band(vAt.x / 17.5, 0.13, 0.165, px / 17.5) - 0.2 * band(vAt.y / 26.4, 0.965, 1.0, py / 26.4);
    vec2 cell = floor(vec2(col, row)); float luck = hash(cell + floor(tall * 2.0 + 0.5)), near = 1.0 - smoothstep(0.35, 1.0, max(px / 2.5, py / 3.1));
    vec3 room = mix(vec3(1.0, 0.66, 0.33), vec3(1.0, 0.86, 0.66), hash(cell + 3.0)) * (0.35 + 0.65 * hash(cell + 9.0)), glass = vec3(0.012, 0.014, 0.026) + vColor * 0.055 + mix(vec3(0.13, 0.09, 0.05), room * step(0.80, luck), near);
    vec3 c = mix(stone, glass, pane) * vHigh.y;
    // The street's own light climbs the first floors.
    c += mix(vColor, vec3(1.0, 0.45, 0.75), 0.45) * 0.42 * exp(-vAt.y / 8.0);
    gl_FragColor = vec4(c, uNight * reach());
  }
`,E0=`
  attribute vec2 aAt; attribute vec2 aSize; attribute vec3 aColor; varying vec2 vAt; varying vec3 vColor; varying float vDist;
  void main() {
    vAt = aAt; vColor = aColor;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    // As wide as the picture plane asks for, and upright.
    vec3 up = normalize((modelViewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
    mv.xyz += vec3(1.0, 0.0, 0.0) * aAt.x * aSize.x + up * aAt.y * aSize.y;
    vDist = -mv.z; gl_Position = projectionMatrix * mv;
  }
`,k0=`
  ${K}
  varying vec2 vAt; varying vec3 vColor;
  void main() { float a = max(0.0, 1.0 - length(vAt)); gl_FragColor = vec4(vColor * a * a * (1.15 - 0.5 * vAt.y) * uNight * reach(), 1.0); }
`,S0=`
  ${K}
  varying vec2 vAt; varying vec3 vSpot;
  float soft3(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0)), f.x), f.y); }
  void main() {
    vec3 eye = normalize(vSpot - cameraPosition); float down = max(-eye.y, 0.03), px = fwidth(vAt.x) + fwidth(vAt.y);
    // Where the mirrored look meets the lit fronts on either side.
    vec2 far = vSpot.xz + eye.xz / down * 14.0; float a = soft3(far * 0.045), b = soft3(far.yx * 0.031 + 7.0), wet = 0.55 + 0.45 * soft3(vAt * vec2(0.05, 0.22)), fine = pow(soft3(far * 0.21 + 3.0), 3.0);
    vec3 tone = mix(mix(vec3(1.0, 0.50, 0.16), vec3(1.0, 0.16, 0.52), smoothstep(0.35, 0.65, a)), mix(vec3(0.25, 0.30, 1.0), vec3(1.0, 0.78, 0.45), smoothstep(0.4, 0.7, a)), smoothstep(0.45, 0.62, b));
    float edge = smoothstep(0.25, 1.0, abs(vAt.y) / 21.0), graze = 0.35 + 0.65 * pow(1.0 - down, 2.0);
    vec3 c = vec3(0.018, 0.017, 0.026) + tone * wet * graze * (0.075 + 0.17 * edge + 0.55 * fine);
    // Lane lines, as long as they are wide enough to see.
    float lane = abs(fract(abs(vAt.y) / 3.6) - 0.5) * 3.6; c += vec3(0.42, 0.40, 0.36) * smoothstep(1.62, 1.70, lane) * step(0.62, fract(vAt.x / 12.0)) * (1.0 - smoothstep(0.15, 0.6, px)) * step(abs(vAt.y), 18.5);
    gl_FragColor = vec4(c, 0.93 * uNight * reach() * smoothstep(21.0, 19.5, abs(vAt.y)));
  }
`,T0=`
  attribute vec2 aAt; attribute vec3 aColor; varying vec2 vAt; varying vec3 vColor; varying float vDist;
  void main() { vAt = aAt; vColor = aColor; vec3 p = position; ${Z} }
`,R0=`
  ${K}
  uniform sampler2D uBoard; varying vec2 vAt; varying vec3 vColor;
  void main() {
    vec4 c = texture2D(uBoard, vAt), soft = texture2D(uBoard, vAt, 4.0);
    // Lit letters by night, with a little of their own light around them, and painted ones by day.
    float a = smoothstep(0.25, 0.62, c.a), halo = soft.a * soft.a; vec3 letter = c.rgb / max(c.a, 0.02), air = soft.rgb / max(soft.a, 0.02);
    gl_FragColor = vec4(mix(letter * 0.86, mix(air, letter * 1.22, a), uNight), mix(a, max(a, halo * 0.5), uNight) * reach());
  }
`,C0=`
  attribute vec4 aColor; varying vec4 vPaint; varying vec3 vOut; varying float vDist;
  void main() { vPaint = aColor; vOut = normal; vec3 p = position; ${Z} }
`,H0=`
  ${K}
  uniform vec3 uSun; uniform vec3 uBeam; uniform vec3 uShade; varying vec4 vPaint; varying vec3 vOut;
  void main() { vec3 light = uShade * (0.56 + 0.12 * vOut.y) + uBeam * max(dot(vOut, uSun), 0.0) * 0.62; gl_FragColor = vec4(vPaint.rgb * mix(light, light + vPaint.w * 0.36, uNight), reach()); }
`,q0=`
  ${K}
  uniform vec3 uSun; uniform vec3 uBeam; uniform vec3 uShade; uniform vec3 uSkin; uniform vec3 uSeams; varying vec3 vOn;
  void main() {
    float a = atan(vOn.z, vOn.x) / 6.2832 * 16.0, w = fwidth(a), seam = band(a + 0.5, 0.44, 0.56, min(w, 0.5)), v = asin(clamp(vOn.y, -1.0, 1.0)), fw = fwidth(v);
    float ring = 0.0; for (int i = 0; i < 5; i++) { float at = i == 0 ? 0.52 : i == 1 ? 0.60 : i == 2 ? -0.42 : i == 3 ? -0.50 : -1.05; ring = max(ring, 1.0 - smoothstep(0.018, 0.018 + fw, abs(v - at))); }
    vec3 light = uShade * (0.6 + 0.12 * vOn.y) + uBeam * max(dot(vOn, uSun), 0.0) * 0.62; float neonLine = max(seam, ring);
    vec3 day = mix(uSkin, uSeams, neonLine) * light, night = uSkin * (0.55 + 0.35 * vOn.y) + uSeams * neonLine * 1.35;
    gl_FragColor = vec4(mix(day, night, uNight), reach());
  }
`,z0=`
  attribute vec3 aAt; attribute vec3 aWay; varying vec3 vAt; varying vec3 vTint; varying float vDist;
  void main() { vAt = aAt; vec3 p = position; float facing = dot(normalize(cameraPosition - p), aWay); vTint = mix(vec3(1.0, 0.06, 0.035), vec3(1.0, 0.90, 0.70), smoothstep(-0.15, 0.15, facing)); ${Z} }
`,F0=`
  ${K}
  varying vec3 vAt; varying vec3 vTint;
  float soft1(float x, float s) { float i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(hash(vec2(i, s)), hash(vec2(i + 1.0, s)), f); }
  void main() {
    float s = vAt.x - uTime * (9.0 + 2.0 * fract(vAt.z * 0.37)), flow = pow(soft1(s / 34.0, vAt.z), 2.2) * 1.5 + 0.55 * pow(soft1(s / 9.0, vAt.z + 5.0), 3.0) + 0.10;
    gl_FragColor = vec4(vTint * flow * pow(max(0.0, 1.0 - abs(vAt.y)), 1.5) * uNight * reach() * 0.78, 1.0);
  }
`,M0=`attribute vec3 aColor; attribute vec3 aNext; attribute float aLit; varying vec3 vSpot; varying vec3 vColor; varying vec3 vNext; varying float vLit; varying float vDist; void main() { vSpot = position; vColor = aColor; vNext = aNext; vLit = aLit; vec3 p = position; ${Z} }`,O0=`
  ${K}
  varying vec3 vSpot; varying vec3 vColor; varying vec3 vNext; varying float vLit;
  float soft2(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0)), f.x), f.y); }
  void main() {
    vec2 to = vSpot.xz - cameraPosition.xz; float turn = atan(to.x, to.y), away = length(to); vec3 c;
    if (vLit > 0.5) c = mix(vColor, vNext, soft2(vSpot.xz * 0.5 + uTime * 0.4)) * (0.50 + 0.30 * soft2(vSpot.xz * 1.3 - uTime * 0.6));
    else {
      float ripple = (soft2(vSpot.xz * vec2(0.5, 0.5) + uTime * 0.55) - 0.5) * 0.030 + (soft2(vSpot.xz * 1.9 - uTime * 0.9) - 0.5) * 0.012, x = (turn + ripple) * 46.0, streak = pow(soft2(vec2(x, 3.0)), 3.0), fine = pow(soft2(vec2(x * 3.1, 8.0)), 4.0);
      float low = clamp(1.0 - normalize(cameraPosition - vSpot).y, 0.0, 1.0);
      c = (mix(vColor, vNext, smoothstep(0.35, 0.65, soft2(vec2(x * 0.45, 1.0)))) * streak * 0.62 + vec3(1.0, 0.85, 0.6) * fine * 0.34 * max(vColor.r, max(vColor.g, vColor.b))) * (0.35 + 0.65 * low) * (0.65 + 0.7 * soft2(vec2(x * 0.3, away * 0.16 - uTime * 0.5)));
    }
    gl_FragColor = vec4(c * uNight * reach(), 1.0);
  }
`,N0=`
  attribute vec2 aAt; attribute vec3 aSize; attribute vec3 aColor; attribute vec3 aNext;
  varying vec2 vAt; varying vec3 vSize; varying vec3 vColor; varying vec3 vNext; varying float vDist;
  void main() { vAt = aAt; vSize = aSize; vColor = aColor; vNext = aNext; vec3 p = position; ${Z} }
`,W0=`
  ${K}
  varying vec2 vAt; varying vec3 vSize; varying vec3 vColor; varying vec3 vNext;
  vec3 slide(float n, vec2 uv, float seed) {
    float a = hash(vec2(n, seed)), b = hash(vec2(seed, n + 3.0)), tilt = (b - 0.5) * 1.6;
    vec3 one = a < 0.5 ? vColor : vNext, two = a < 0.5 ? vNext : vColor;
    vec3 c = mix(one, two, smoothstep(0.15, 0.95, uv.y + tilt * (uv.x - 0.5) + 0.18 * sin(uTime * 0.7 + seed * 9.0)));
    // Something bright that drifts, and bars where a sign would have its words.
    vec2 m = vec2(0.3 + 0.4 * a + 0.12 * sin(uTime * 0.5 + seed * 20.0), 0.6);
    c = mix(c, vec3(1.0, 0.97, 0.92), 0.85 * (1.0 - smoothstep(0.1, 0.34, length((uv - m) * vec2(min(vSize.x / vSize.y, 2.5), 1.0)))) * step(0.35, b));
    float bars = band(uv.y * 9.0, 0.25, 0.75, fwidth(uv.y * 9.0)) * step(uv.y, 0.34) * step(0.1, uv.y) * step(0.12, uv.x) * step(uv.x, 0.45 + 0.45 * hash(vec2(floor(uv.y * 9.0), n)));
    return mix(c, vec3(1.0), bars * 0.32);
  }
  void main() {
    float seed = vSize.z, every = 4.0 + 5.0 * seed, t = uTime / every + seed * 11.0, n = floor(t), wipe = smoothstep(0.0, 0.09, fract(t) - vAt.x * 0.05);
    vec3 c = mix(slide(n - 1.0, vAt, seed), slide(n, vAt, seed), wipe);
    vec2 edge = min(vAt, 1.0 - vAt) * vSize.xy;
    c *= 0.25 + 0.75 * smoothstep(0.15, 0.5, min(edge.x, edge.y));
    gl_FragColor = vec4(c * 1.12, uNight * reach());
  }
`,Te=`
  attribute vec3 aColor; attribute vec3 aNext; attribute vec2 aSize;
  uniform float uScale; uniform float uTime; uniform float uFar; uniform float uSmallest; uniform float uCarry;
  varying vec3 vColor;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vColor = mix(aColor, aNext, 0.5 + 0.5 * sin(uTime * 0.6 - aSize.y * 6.2832)) * (1.0 - smoothstep(uFar * 0.6 * uCarry, uFar * 1.9 * uCarry, -mv.z));
    gl_PointSize = clamp(aSize.x * uScale / -mv.z, uSmallest, 420.0);
    gl_Position = projectionMatrix * mv;
  }
`,Ae=`
  uniform float uNight; uniform float uLevel; uniform float uSoft; varying vec3 vColor;
  void main() { float a = pow(max(0.0, 1.0 - length(gl_PointCoord - 0.5) * 2.0), uSoft); gl_FragColor = vec4(vColor * a * uLevel * uNight, 1.0); }
`,m0=`
  attribute vec2 aAt; attribute vec3 aColor; varying vec2 vAt; varying vec3 vColor; varying float vDist;
  void main() { vAt = aAt; vColor = aColor; vec3 p = position; ${Z} }
`,L0=`
  ${K}
  varying vec2 vAt; varying vec3 vColor;
  void main() { float a = max(0.0, 1.0 - dot(vAt, vAt)); gl_FragColor = vec4(vColor * a * a * uNight * reach(), 1.0); }
`,P0=`
  attribute vec3 aCar; uniform sampler2D uLine; uniform vec3 uStreet; uniform float uTime; uniform float uScale; uniform float uFar; varying vec3 vColor;
  vec3 at(float i) { return texelFetch(uLine, ivec2(int(clamp(i, 0.0, uStreet.x - 1.0)), 0), 0).xyz; }
  void main() {
    float way = aCar.y < 0.0 ? -1.0 : 1.0, s = fract(aCar.x + way * uTime * aCar.z / uStreet.y) * (uStreet.x - 1.0), i = floor(s);
    vec3 a = at(i), b = at(i + 1.0), d = normalize(b - a), p = mix(a, b, fract(s));
    p += vec3(-d.z, 0.0, d.x) * aCar.y; p.y += 0.9;
    // White toward whoever looks, and red away from them.
    float facing = dot(normalize(cameraPosition - p), d) * way;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vColor = mix(vec3(0.95, 0.10, 0.05), vec3(1.0, 0.94, 0.80), smoothstep(-0.12, 0.12, facing)) * (1.0 - smoothstep(uFar * 0.5, uFar * 1.5, -mv.z));
    gl_PointSize = clamp(4.4 * uScale / -mv.z, 1.6, 34.0);
    gl_Position = projectionMatrix * mv;
  }
`,V0=`
  ${K}
  varying vec2 vAt; varying vec3 vColor;
  void main() { gl_FragColor = vec4(vColor * pow(1.0 - vAt.y, 1.6) * uNight, 1.0); }
`,u0=`
  varying vec3 vOn; varying float vDist;
  void main() { vOn = normal; vec3 p = position; ${Z} }
`,D0=`
  ${K}
  uniform vec3 uColors[4]; uniform vec3 uMiddle; uniform float uFaces[12]; uniform float uMany; varying vec3 vOn;
  ${i0}
  vec3 flow() {
    float t = uTime * 0.12; vec3 q = vOn * 2.1;
    for (int i = 0; i < 3; i++) q += 0.75 * sin(q.yzx * 1.7 + vec3(t, t * 1.3, -t) + float(i) * 1.9);
    float k = 0.5 + 0.5 * sin(q.x + q.y), m = 0.5 + 0.5 * sin(q.z * 1.4 + t * 2.0);
    return mix(mix(uColors[0], uColors[1], k), mix(uColors[2], uColors[3], k), smoothstep(0.35, 0.75, m));
  }
  void main() {
    vec3 c;
    if (uMany < 0.5) c = flow();
    else {
      // The face looks at whoever looks at it, so it is whole from every side of town.
      vec3 to = cameraPosition - uMiddle; float flatWay = length(to.xz), tilt = clamp(atan(to.y, flatWay), -0.1, 0.62);
      vec3 ahead = normalize(vec3(to.x / flatWay * cos(tilt), sin(tilt), to.z / flatWay * cos(tilt))), right = normalize(vec3(ahead.z, 0.0, -ahead.x)), up = cross(ahead, right);
      vec2 p = vec2(dot(vOn, right), dot(vOn, up));
      const float EVERY = 8.0; float turn = uTime / EVERY, n = mod(floor(turn), uMany), s = fract(turn), k = clamp((s - 0.93) / 0.07 * 1.7 - 0.7 * length(p - vec2(0.0, 0.2)), 0.0, 1.0);
      // One face pops into the next from the middle outward.
      bool next = k > 0.02; int which = int(next ? mod(n + 1.0, uMany) : n); float f = 0.0; for (int i = 0; i < 12; i++) if (i == which) f = uFaces[i];
      c = face(f, p, next ? (s - 1.0) * EVERY + 0.02 : s * EVERY + 0.02);
      c = mix(c, vec3(1.0), smoothstep(0.0, 0.05, k) * (1.0 - smoothstep(0.05, 0.35, k)) * 0.85);
      c *= 1.0 - 0.30 * smoothstep(0.80, 1.0, length(p));
    }
    // By day it is a screen in the sun: a little paler.
    gl_FragColor = vec4(mix(mix(c, vec3(0.62), 0.12) * 0.95, c * 1.02, uNight), reach());
  }
`,j0=`
  attribute vec2 aAt; attribute vec2 aJet; uniform float uTime; varying vec2 vAt; varying float vDist;
  void main() {
    vAt = aAt;
    // They dance together, in waves that run along the line, and rest in between.
    float wave = 0.5 + 0.5 * sin(uTime * 1.1 - aJet.y * 9.0), show = 0.35 + 0.65 * smoothstep(-0.3, 0.6, sin(uTime * 0.17));
    vec3 p = position; p.y += aAt.y * aJet.x * (0.3 + 0.7 * wave * wave) * show;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    mv.x += aAt.x * (0.35 + 1.6 * aAt.y * (1.15 - aAt.y));
    vDist = -mv.z; gl_Position = projectionMatrix * mv;
  }
`,B0=`
  ${K}
  varying vec2 vAt;
  void main() { gl_FragColor = vec4(vec3(1.0, 0.98, 0.93) * (1.0 - vAt.x * vAt.x) * mix(1.0, 0.25, vAt.y) * smoothstep(1.0, 0.8, vAt.y) * uNight * reach(), 1.0); }
`,I=v=>new Se(v).toArray(),j=v=>{let oe=Math.sin(v*91.7)*43758.5453;return oe-Math.floor(oe)};function $0(v){let oe=Math.max(16,Math.sqrt(v.reduce((O,ee)=>O+Math.abs(we.area(ee)),0)/1e3)),U=[...v],_=[];for(let O=U.pop();O;O=U.pop()){let ee=O.map((te,b)=>te.distanceTo(O[(b+1)%3])),Y=ee.indexOf(Math.max(...ee)),ae=O[Y],Q=O[(Y+1)%3],H=O[(Y+2)%3];if(ee[Y]<=oe||_.length+U.length>=8e3){_.push(O);continue}let B=ae.clone().lerp(Q,.5);U.push([ae,B,H],[B,Q,H])}return _}function et(v,oe,U,_,O,ee="",Y={},ae=!1,Q=()=>{}){let H=new Qe,B=new Set,te=a0(oe),b=p=>{let[S,e]=te(p);return new le(S/2,e/2)},L=!1,$=[],Re={value:1},Ce={value:.16},He={transparent:!0,depthWrite:!1,blending:$e,blendSrc:We,blendDst:We},fe=new Set,re=new Set,ne=p=>{H.add(p),ae&&(p.visible=!1,fe.add(p))},N=(p,S,e,q={},A=!1)=>{let T=new Fe;for(let[W,[t,o]]of Object.entries(e))T.setAttribute(W,new ze(t,o));let C=new he({vertexShader:p,fragmentShader:S,...He,...q,uniforms:{..._,...q.uniforms}}),z=A?new e0(T,C):new ve(T,C);return z.frustumCulled=!1,z.renderOrder=21,$.push(T,C),ne(z),z},P=p=>U(p.x,-p.y),qe=p=>{let S=new Le;return S.anisotropy=4,$.push(S),r0(`${ee}/${p}`).then(e=>{S.image=e.image,S.flipY=e.flipY,S.needsUpdate=!0,Q()}).catch(()=>{}),S},X={position:[[],3],aColor:[[],3],aNext:[[],3],aSize:[[],2]},de=structuredClone(X),ie=(p,S,e,q,A,T,C,z=0)=>{p.position[0].push(S,e,q),p.aColor[0].push(...A),p.aNext[0].push(...T),p.aSize[0].push(C,z)},xe=Y.sun??{uSun:{value:new ce(0,1,0)},uBeam:{value:new ce(1,1,1)},uShade:{value:new ce(1,1,1)}},ge=v.board?qe(O?v.board.replace(".webp","-small.webp"):v.board):new Le,me=v0(ge,_.uTime,Q),Ee=[];$.push(me);let ye=Y.hung?.(v.boards??[],v.fronts??[],{to:b,ground:U,rgb:I,head:K,place:Z,daylight:xe,own:$,small:O,layer:N,storm:Y.storm??{value:0}});function*p0(){let p=ye?.day();p&&(B.add(p),yield);for(let e of v.balls??[]){let q=b(e.at),A=new Me(e.radius,64,40),T=new ce(q.x,P(q)+e.middle,-q.y),C=(e.faces??[]).slice(0,12);A.translate(T.x,T.y,T.z);let z=new he({vertexShader:u0,fragmentShader:D0,transparent:!0,depthWrite:!1,uniforms:{..._,uMiddle:{value:T},uMany:{value:C.length},uFaces:{value:Array.from({length:12},(t,o)=>Math.max(0,c0.indexOf(C[o])))},uColors:{value:[0,1,2,3].map(t=>new Se(e.colors[t%e.colors.length]))}}}),W=new ve(A,z);W.renderOrder=20,$.push(A,z),ne(W),B.add(W)}let S={position:[[],3],normal:[[],3],aColor:[[],4]};for(let{at:e,turn:q,boxes:A}of v.pylons??[]){let T=b(e),C=P(T),z=q*Math.PI/180,W=[Math.sin(z),Math.cos(z)],t=[-Math.cos(z),Math.sin(z)];for(let{x:o=0,y:h=0,w:l,d:a,low:m,high:s,color:w,glow:r=0}of A){let c=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([d,g])=>{let n=o+d*l/2,y=h+g*a/2;return[T.x+t[0]*n+W[0]*y,T.y+t[1]*n+W[1]*y]}),i=I(w),x=(d,g,n)=>{S.position[0].push(d[0],C+g,-d[1]),S.normal[0].push(n[0],n[1],n[2]),S.aColor[0].push(...i,r)};c.forEach((d,g)=>{let n=c[(g+1)%4],y=Math.hypot(n[0]-d[0],n[1]-d[1])||1,E=[(n[1]-d[1])/y,0,(n[0]-d[0])/y],F=[(d[0]+n[0])/2-(c[0][0]+c[2][0])/2,(d[1]+n[1])/2-(c[0][1]+c[2][1])/2];E[0]*F[0]-E[2]*F[1]<0&&(E=E.map(k=>-k));for(let[k,V]of[[d,m],[n,m],[n,s],[d,m],[n,s],[d,s]])x(k,V,E)});for(let d of[0,1,2,0,2,3])x(c[d],s,[0,1,0])}}if(S.position[0].length){let e=N(C0,H0,S,{blending:pe,depthWrite:!0,side:se,uniforms:xe});e.renderOrder=16,B.add(e)}for(let e of v.balloons??[]){let q=b(e.at),A=new Me(e.radius,48,32),T=new he({vertexShader:u0,fragmentShader:q0,transparent:!0,uniforms:{..._,...xe,uSkin:{value:new Se(e.skin)},uSeams:{value:new Se(e.seams)}}});A.translate(q.x,P(q)+e.middle,-q.y);let C=new ve(A,T);C.renderOrder=16,$.push(A,T),ne(C),B.add(C)}if(yield,v.board&&v.signs?.length){let e={position:[[],3],aAt:[[],2],aColor:[[],3]};for(let A of v.signs){let T=b(A.from),C=b(A.to),z=(P(T)+P(C))/2,[W,t,o,h]=A.cell;for(let[l,a,m,s]of[[T,A.low,0,1],[C,A.low,1,1],[C,A.high,1,0],[T,A.low,0,1],[C,A.high,1,0],[T,A.high,0,0]])e.position[0].push(l.x,z+a,-l.y),e.aAt[0].push(W+m*o,1-(t+s*h)),e.aColor[0].push(1,1,1)}let q=N(T0,R0,e,{blending:pe,uniforms:{uBoard:{value:ge}}});q.renderOrder=24,B.add(q)}yield;for(let e of v.panels??[]){let q=me.add({shows:e.shows,wide:e.wide,high:e.high,hold:e.hold??14,words:e.words},O);Ee.push(q);let A=e.points.length/e.cols,T=e.foot&&P(b(e.foot)),C=e.points.map(([t,o,h])=>{let l=b([t,o]);return[l.x,(T??P(l))+h,-l.y]}),z={position:[[],3],aAt:[[],2]};for(let t=0;t+1<A;t++)for(let o=0;o+1<e.cols;o++)for(let[h,l]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]])z.position[0].push(...C[(t+l)*e.cols+o+h]),z.aAt[0].push(((o+h)/(e.cols-1)-.5)*e.wide,((t+l)/(A-1)-.5)*e.high);let W=N(g0,y0,z,{side:se,...e.add?{}:{blending:pe,depthWrite:!0},polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,uniforms:{uPicture:{value:q.texture},uSize:{value:new le(e.wide,e.high)},uPower:{value:e.power??1},uAdd:{value:e.add?1:0}}});W.frustumCulled=!0,W.onBeforeRender=q.saw,W.renderOrder=e.add?22:18,e.add||B.add(W)}if(yield,v.mall&&v.panels?.[v.mall.panel]){let e=v.mall,q=v.panels[e.panel],A=b(e.from),T=b(e.to),C=A.distanceTo(T),z=T.clone().sub(A).divideScalar(C),W={position:[[],3],aAt:[[],2]},t=Math.ceil(C/6),o=6;for(let a=0;a<t;a++)for(let m=0;m<o;m++)for(let[s,w]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){let r=(a+s)/t*C,c=((m+w)/o*2-1)*e.half,i=A.x+z.x*r+z.y*c,x=A.y+z.y*r-z.x*c;W.position[0].push(i,U(i,-x)+.12,-x),W.aAt[0].push(r-C/2,c)}let h=a=>({value:Array.from({length:12},(m,s)=>new ce(...I(a[Math.min(a.length-1,Math.floor(s/12*a.length))])))}),l={uPicture:{value:Ee[e.panel].texture},uSize:{value:new le(q.wide,q.high)}};N(f0,b0,W,{side:se,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,uniforms:{...l,uLeft:h(e.left),uRight:h(e.right),uAlong:{value:new ce(z.x,0,-z.y)},uHigh:{value:e.high},uHalf:{value:e.half},uLong:{value:C}}}).renderOrder=19}}function*h0(){ye&&(ye.dark(),yield);let p={position:[[],3],aAt:[[],2],aHigh:[[],3],aColor:[[],3]};for(let t of v.washes??[]){yield;let o=t.outline.map(b);we.area(o)<0&&(o=o.reverse());let{foot:h,rise:l}=Pe(U,o),a=h+(t.base?t.base+l:0),m=h+l+t.top,s=I(t.color),w=[m-a,t.strength??1,{wall:0,lines:1,floors:2,glass:3}[t.look??"wall"]],r=t.crown&&I(t.crown),c=0,i=0;o.forEach((x,d)=>{let g=o[(d+1)%o.length],n=x.distanceTo(g);if(n<.05)return;let y=[(g.y-x.y)/n*.35,-(g.x-x.x)/n*.35];for(let[E,F,k]of[[x,a,c],[g,a,c+n],[g,m,c+n],[x,a,c],[g,m,c+n],[x,m,c]])p.position[0].push(E.x+y[0],F,-(E.y+y[1])),p.aAt[0].push(k,F-a),p.aHigh[0].push(...w),p.aColor[0].push(...s);if(r)for(let E=O?4:1.2;i<c+n;i+=E){let F=x.clone().lerp(g,Math.max(0,i-c)/n);ie(X,F.x+y[0],m+.4,-(F.y+y[1]),r.map(k=>k*.5),r.map(k=>k*.5),.8)}c+=n})}p.position[0].length&&(N(w0,A0,p,{blending:pe,depthWrite:!0}).renderOrder=17),yield;let S={position:[[],3],aAt:[[],2],aSize:[[],2],aColor:[[],3]},e={position:[[],3],aAt:[[],2],aColor:[[],3]};for(let t of v.washes??[]){yield;let o=t.outline.map(b);we.area(o)<0&&(o=o.reverse());let{foot:h,rise:l}=Pe(U,o),a=h+(t.base?t.base+l:0),m=h+l+t.top,s=m-a,w=(t.strength??1)*(t.look==="glass"?0:t.look&&t.look!=="wall"?.6:1),r=I(t.color).map(n=>n*w),[c,i,x,d]=o.reduce(([n,y,E,F],k)=>[Math.min(n,k.x),Math.max(y,k.x),Math.min(E,k.y),Math.max(F,k.y)],[1e9,-1e9,1e9,-1e9]),g=Math.min(90,Math.hypot(i-c,d-x)/2);if(w){if(s>9)for(let[n,y]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])S.position[0].push((c+i)/2,a+s*.45,-(x+d)/2),S.aAt[0].push(n,y),S.aSize[0].push(g*1.25+Math.min(24,g),s*.62+Math.min(30,g*1.5)),S.aColor[0].push(...r.map(E=>E*.32));for(let n of we.triangulateShape(o,[]))for(let y of n)e.position[0].push(o[y].x,m+.35,-o[y].y),e.aAt[0].push(0,0),e.aColor[0].push(...r.map(E=>E*.07));(!t.base||t.base<3)&&o.forEach((y,E)=>{let F=o[(E+1)%o.length],k=y.distanceTo(F);if(k<2)return;let V=[(F.y-y.y)/k,-(F.x-y.x)/k],f=Math.max(1,Math.ceil(k/30));for(let u=0;u<f;u++)for(let[R,M]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){let J=y.clone().lerp(F,(u+R)/f),D=J.x+V[0]*M*32,G=J.y+V[1]*M*32;e.position[0].push(D,U(D,-G)+.55,-G),e.aAt[0].push(0,M),e.aColor[0].push(...r.map(be=>be*.46))}})}}if(v.glitter)for(let{line:t}of v.streets??[]){let o=t.map(b),h=0;o.forEach((l,a)=>{if(h+=a?l.distanceTo(o[a-1]):0,a&&h<95)return;h=0;let m=I(["#ff9a5a","#a05cff","#ff5fa8","#ffb45a","#5a7dff"][Math.floor(j(a+.3)*5)]),s=(j(a+.7)-.5)*120;for(let[w,r]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])S.position[0].push(l.x+s,P(l)+34,-l.y),S.aAt[0].push(w,r),S.aSize[0].push(190,92),S.aColor[0].push(...m.map(c=>c*.085))})}S.position[0].length&&(N(E0,k0,S).renderOrder=23),yield;let q={position:[[],3],aAt:[[],2],aSize:[[],3],aColor:[[],3],aNext:[[],3]};for(let[t,o]of(v.screens??[]).entries()){yield;let h=b(o.from),l=b(o.to),a=h.distanceTo(l),m=(P(h)+P(l))/2,s=m+o.low,w=m+o.high,r=j(t+1),c=I(o.colors[0]),i=I(o.colors[1%o.colors.length]);for(let[k,V,f,u]of[[h,s,0,0],[l,s,1,0],[l,w,1,1],[h,s,0,0],[l,w,1,1],[h,w,0,1]])q.position[0].push(k.x,V,-k.y),q.aAt[0].push(f,u),q.aSize[0].push(a,w-s,r),q.aColor[0].push(...c),q.aNext[0].push(...i);let x=h.clone().add(l).divideScalar(2),d=new le(l.y-h.y,h.x-l.x).divideScalar(a),g=Math.max(a,w-s),n=c.map((k,V)=>(k+i[V])/2);if(o.quiet)continue;ie(de,x.x+d.x*3,(s+w)/2,-(x.y+d.y*3),c,i,g*1.8,r);let y=9+g*.75,E=x.clone().addScaledVector(d,y*.55),F=3;for(let k=0;k<F;k++)for(let V=0;V<F;V++)for(let[f,u]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){let R=(k+f)/F*2-1,M=(V+u)/F*2-1,J=E.x+R*y,D=E.y+M*y;e.position[0].push(J,U(J,-D)+.6,-D),e.aAt[0].push(R,M),e.aColor[0].push(...n.map(G=>G*.2))}}q.position[0].length&&(N(N0,W0,q,{blending:pe}).renderOrder=22),yield;for(let{line:t,wide:o,colors:h,lanes:l=3}of v.streets??[]){let a=t.map(b),m=h.map(I),s=a.map((f,u)=>{let R=(a[u+1]??f).clone().sub(a[u-1]??f).normalize();return new le(-R.y,R.x)}),w=6;for(let f=0;f+1<a.length;f++)for(let u=0;u<w;u++)for(let[R,M]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){let J=(u+M)/w*2-1,D=a[f+R].clone().addScaledVector(s[f+R],J*o/2),G=.75+.5*j(f+R+.5),be=m[Math.floor(j((f+R)*1.3+.2)*m.length)];e.position[0].push(D.x,P(D)+.5,-D.y),e.aAt[0].push(0,J),e.aColor[0].push(...be.map(ke=>ke*G))}let r=[0];for(let f=1;f<a.length;f++)r.push(r[f-1]+a[f].distanceTo(a[f-1]));let c=r[r.length-1],i=512,x=new Float32Array(i*4);for(let f=0,u=0;f<i;f++){let R=f/(i-1)*c;for(;u<a.length-2&&r[u+1]<R;)u++;let M=a[u].clone().lerp(a[u+1],(R-r[u])/(r[u+1]-r[u]||1));x.set([M.x,P(M),-M.y,0],f*4)}let d=new Ze(x,i,1,Ke,Ue);d.needsUpdate=!0,$.push(d);let g=[],n=O?30:13;for(let f of[1,-1])for(let u=0;u<l;u++)for(let R=0;R*n<c;R++){let M=j(R*7+u*31+f*3);M>.3&&g.push((R+M*1.6)*n/c%1,f*(6+u*3.6+j(R*3+u)*.9),7+u*2.2)}let y=N(P0,Ae,{position:[new Array(g.length).fill(0),3],aCar:[g,3]},{uniforms:{uLine:{value:d},uStreet:{value:new ce(i,c,0)},uLevel:Re,uSoft:{value:1.1}}},!0);y.name="traffic";let E={position:[[],3],aAt:[[],3],aWay:[[],3]};for(let f of[1,-1])for(let u=0;u<l*2;u++){let R=-f*(4.8+u*1.85),M=.42,J=u*3+f+7;for(let D=0;D+1<a.length;D++)for(let[G,be]of[[0,-1],[1,-1],[1,1],[0,-1],[1,1],[0,1]]){let ke=a[D+G].clone().addScaledVector(s[D+G],R+be*M),je=a[Math.min(a.length-1,D+1)].clone().sub(a[D]).normalize().multiplyScalar(f);E.position[0].push(ke.x,P(ke)+1,-ke.y),E.aAt[0].push(f>0?r[D+G]:c-r[D+G],be,J),E.aWay[0].push(je.x,0,-je.y)}}let F={position:[[],3],aAt:[[],2]};for(let f=0;f+1<a.length;f++)for(let[u,R]of[[0,-1],[1,-1],[1,1],[0,-1],[1,1],[0,1]]){let M=a[f+u].clone().addScaledVector(s[f+u],R*21);F.position[0].push(M.x,P(a[f+u])+.7,-M.y),F.aAt[0].push(r[f+u],R*21)}let k=N(f0,S0,F,{side:se,blending:pe,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4});k.name="traffic",k.renderOrder=18;let V=N(z0,F0,E,{side:se});V.name="traffic",V.renderOrder=20}e.position[0].length&&(N(m0,L0,e,{polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}).renderOrder=19),yield;for(let{at:t,colors:o,size:h}of v.bulbs??[])t.forEach(([l,a,m],s)=>{let w=b([l,a]),r=s/t.length*o.length,c=Math.floor(r);ie(X,w.x,P(w)+m,-w.y,I(o[c%o.length]),I(o[(c+1)%o.length]),h,s/t.length*2)});X.position[0].length&&N(Te,Ae,X,{uniforms:{uLevel:Re,uSoft:{value:1.2},uSmallest:{value:1.7},uCarry:{value:1}}},!0),de.position[0].length&&N(Te,Ae,de,{uniforms:{uLevel:Ce,uSoft:{value:2.2},uSmallest:{value:1},uCarry:{value:1}}},!0),yield;let A={position:[[],3],aAt:[[],2],aColor:[[],3]};for(let t of v.beams??[]){let o=b(t.at),h=P(o)+t.base,l=12,a=I(t.color).map(m=>m*.13);for(let m of[1,.8,.6,.42,.26,.12])for(let s=0;s<l;s++)for(let[w,r]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){let c=(s+w)/l*Math.PI*2,i=t.wide*m*(.5+r*1.6);A.position[0].push(o.x+i*Math.cos(c),h+r*t.high,-o.y+i*Math.sin(c)),A.aAt[0].push(0,r),A.aColor[0].push(...a)}}A.position[0].length&&N(m0,V0,A),yield;let T={position:[[],3],aColor:[[],3],aNext:[[],3],aLit:[[],1]};for(let t of v.lakes??[]){yield;let o=t.outline.map(b),h=I(t.colors[0]),l=I(t.colors[1%t.colors.length]),a=we.triangulateShape(o,[]).map(m=>m.map(s=>o[s]));for(let m of(t.lit?a:$0(a)).flat())T.position[0].push(m.x,P(m)+(t.lit?.5:.4),-m.y),T.aColor[0].push(...h),T.aNext[0].push(...l),T.aLit[0].push(t.lit?1:0)}if(T.position[0].length&&(N(M0,O0,T,{side:se,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}).renderOrder=19),yield,v.glitter&&Y.roads){let t=structuredClone(X);for(let r of Object.keys(t))t[r][0].length=0;let o=O?v.glitter.most/5:v.glitter.most,h=v.glitter.colors.map(I),l=Y.roads.map(([,...r])=>{let c=0;for(let i=0;i+3<r.length;i+=2)c+=Math.hypot(r[i+2]-r[i],r[i+3]-r[i+1]);return c/2}),a=l.reduce((r,c)=>r+c,0),m=Math.max(9,a/o),s=0,w=0;for(let[,...r]of Y.roads){yield;for(let c=0;c+3<r.length;c+=2){let[i,x,d,g]=[r[c]/2,r[c+1]/2,r[c+2]/2,r[c+3]/2],n=Math.hypot(d-i,g-x);for(;s<n;s+=m*(.4+1.2*j(++w))){let y=s/n,E=(j(w+.3)-.5)*2,F=E*Math.abs(E)*46,k=i+(d-i)*y-(g-x)/n*F,V=x+(g-x)*y+(d-i)/n*F,f=j(w+.7),u=h[Math.floor(f*f*h.length)],R=.35+.65*j(w+.11);ie(t,k,U(k,-V)+2.5+6*j(w+.5),-V,u.map(M=>M*R),u.map(M=>M*R*(.55+.45*j(w+.9))),2.1,f*9)}s-=n}}N(Te,Ae,t,{uniforms:{uLevel:{value:1.5},uSoft:{value:.8},uSmallest:{value:1.9},uCarry:{value:2.6}}},!0)}if(yield,v.glitter){let t=structuredClone(X);for(let i of Object.keys(t))t[i][0].length=0;let o=["#ffb866","#ffd9a0","#fff1dc","#ffa348","#ff5fc8","#b45cff","#4f7dff","#38e0ff","#ff4a3d","#ffd23f"].map(I),h=(v.lakes??[]).filter(i=>!i.lit).map(i=>i.outline.map(b)),l=(i,x,d)=>i.reduce((g,n,y)=>{let E=i[(y+1)%i.length];return n.y>d!=E.y>d&&x<(E.x-n.x)*(d-n.y)/(E.y-n.y)+n.x?!g:g},!1),a=new Set,m=[...(v.washes??[]).filter(i=>!i.base&&i.look!=="glass").flatMap(i=>i.outline),...(v.screens??[]).map(i=>i.from)];for(let i of m){let x=b(i),d=Math.floor(x.x/45),g=Math.floor(x.y/45);for(let n of[-1,0,1])for(let y of[-1,0,1])a.add(`${d+n},${g+y}`)}let s=0;for(let{line:i,wide:x}of v.streets??[]){let d=i.map(b);for(let g=0;g+1<d.length;g++){yield;let n=d[g],y=d[g+1],E=n.distanceTo(y)||1;for(let F=Math.round(E*(O?.5:2.2));F>0;F--){s+=1;let k=j(s),V=j(s+.2),f=(j(s+.4)<.5?-1:1)*(x*.34+150*V*V),u=n.x+(y.x-n.x)*k-(y.y-n.y)/E*f,R=n.y+(y.y-n.y)*k+(y.x-n.x)/E*f,M=j(s+.6),J=o[Math.floor(M**1.35*o.length)],D=.4+.6*j(s+.8);!a.has(`${Math.floor(u/45)},${Math.floor(R/45)}`)||h.some(G=>l(G,u,R))||ie(t,u,U(u,-R)+1.5+11*j(s+.5)**2,-R,J.map(G=>G*D),J.map(G=>G*D*(.4+.6*j(s+.9))),1.1+2.6*j(s+.13)**3,M*9)}}}s&&N(Te,Ae,t,{uniforms:{uLevel:{value:1.2},uSoft:{value:1},uSmallest:{value:1.6},uCarry:{value:1.4}}},!0);let w=new Me(3e4,48,24),r=new he({...He,side:Be,uniforms:_,vertexShader:"varying vec3 vWay; void main() { vec3 p = position + cameraPosition; vWay = position; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }",fragmentShader:"uniform float uNight; varying vec3 vWay; void main() { float h = normalize(vWay).y; gl_FragColor = vec4((vec3(0.21, 0.115, 0.055) * exp(-max(h + 0.02, 0.0) * 26.0) + vec3(0.024, 0.014, 0.044) * exp(-max(h, 0.0) * 6.0)) * smoothstep(-0.30, -0.12, h) * uNight, 1.0); }"}),c=new ve(w,r);c.frustumCulled=!1,c.renderOrder=15,$.push(w,r),ne(c)}yield;let C=structuredClone(X);for(let t of Object.keys(C))C[t][0].length=0;for(let{line:t,step:o,size:h,colors:l}of v.strings??[]){let a=t.map(([r,c,i])=>{let x=b([r,c]);return new ce(x.x,P(x)+i,-x.y)}),m=l.map(I),s=O?o*2:o,w=0;for(let r=0;r+1<a.length;r++){let c=a[r].distanceTo(a[r+1]),i=Math.max(1,Math.round(c/s));for(let x=0;x<i;x++){let d=a[r].clone().lerp(a[r+1],x/i),g=m[w%m.length];ie(C,d.x,d.y,d.z,g,g.map(n=>n*.28),h,w%3/3),w++}}}C.position[0].length&&N(Te.replaceAll("uTime * 0.6","uTime * 7.0"),Ae,C,{uniforms:{uLevel:{value:1.25},uSoft:{value:1.3},uSmallest:{value:1},uCarry:{value:.5}}},!0);let z={position:[[],3],aAt:[[],2],aJet:[[],2]},W=v.jets??[];W.forEach(({at:t,high:o},h)=>{let l=b(t),a=P(l)+.5;for(let[m,s]of[[-1,0],[1,0],[1,1],[-1,0],[1,1],[-1,1]])z.position[0].push(l.x,a,-l.y),z.aAt[0].push(m,s),z.aJet[0].push(o,h/W.length)}),W.length&&N(j0,B0,z,{side:se})}let Oe=n0(!1,Q);$.push(Oe);let ue=[p0(),h0()],d0=new o0,Ve=_.uNight.value>.02,De=!1;if(!ae)for(let p of ue)for(;!p.next().done;);let Ne=p=>!fe.has(p)&&(B.has(p)||Ve)&&!(L&&p.name==="traffic");return{group:H,finish(p,S=!0){S&&v.glitter&&_.uNight.value>.02&&Oe.ready(p)&&Oe.over(p,_.uNight.value),me.play(p);for(let e of fe){if(re.size>=4)break;if(!re.has(e)){re.add(e),p.compileAsync(e,d0,H.parent).catch(()=>{}).then(()=>{De||(re.delete(e),fe.delete(e),e.visible=Ne(e),Q())});break}}re.size<Math.min(4,fe.size)&&Q()},night(p){Ve=p;for(let e of H.children)e.visible=Ne(e);let S=performance.now()+5;for(;ue.length&&(ue.length>1||p)&&performance.now()<S;)ue[0].next().done&&ue.shift();ue.length&&(ue.length>1||p)&&Q()},close(p){L=p,Ce.value=p?.08:.16;for(let S of H.children)S.visible=Ne(S)},dispose(){De=!0,H.removeFromParent();for(let p of $)p.dispose()}}}export{$0 as draped,et as neon};
