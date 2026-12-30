/*! OpenCities © 2026 William Zhu and OpenCities contributors | MIT, see LICENSE.txt | City data ODbL 1.0, see ATTRIBUTION.md */
import{e as et,f as tt,g as ot,h as at}from"./chunk-YNWJW3GW.js";import{a as wt,b as Qe,c as Mt,d as kt}from"./chunk-WUUSRUQO.js";import{$ as Ke,Aa as gt,K as Fe,M as pt,O as ve,S as vt,Ua as Le,Y as se,c as Ue,da as qe,ea as bt,fa as yt,hb as xt,la as Ne,oa as Ge,r as $e,t as ut,vb as Je,x as dt,z as mt}from"./chunk-EMNBPPX2.js";var _e=.75,ce=95,te=1.1,Ie=.45,rt=.26,Ve=.15,zt=[2050616,2767454,9054754,3356218,11104298,2056038,7151411],D={any:0,table:1,goods:2,dress:3,desk:4,cafe:5,bar:6,books:7,salon:8,gallery:9,market:10,bicycle:11},Et=new Map;function ie(o,f){for(let i of f.split(" "))Et.set(i,o)}ie(D.table,"restaurant fast_food deli food_court sushi");ie(D.cafe,"cafe bakery ice_cream coffee tea confectionery pastry chocolate dessert");ie(D.bar,"bar pub beer biergarten nightclub");ie(D.books,"books stationery newsagent sheet_music");ie(D.salon,"hairdresser beauty nail_salon nails barber salon");ie(D.gallery,"art_gallery art gallery gift jewelry watches furniture interior_decoration antiques florist kitchen bed carpet lighting frame framing pottery bathroom_furnishing flooring fireplace souvenir");ie(D.dress,"clothing_store clothes shoes boutique fashion fashion_accessories bag leather fabric cosmetics perfumery second_hand wedding baby_goods household_linen curtain wigs accessories");ie(D.desk,"lodging hotel bank cinema theatre massage spa yoga tattoo piercing laundry dry_cleaning travel_agency estate_agent insurance optician copyshop car car_repair motorcycle motorcycle_repair storage_rental tailor funeral_directors ticket telecommunication mobile_phone locksmith hearing_aids pawnbroker repair shoe_repair money_lender gold_buyer rental printing photo_studio");ie(D.market,"grocery supermarket greengrocer market farm");ie(D.goods,"convenience alcohol_shop alcohol wine beverages butcher seafood frozen_food kiosk paint photo camera hifi garden_centre wholesale toys hardware doityourself pharmacy chemist drugstore electronics computer sports outdoor pet variety_store department_store music video_games tobacco cannabis variety general houseware cheese e-cigarette musical_instrument craft health_food nutrition_supplements spices pasta video anime hobby sewing trade medical_supply mall car_parts games rice food spice dairy honey kitchenware hairdresser_supply herbalist appliance electrical collector wool household tableware art_supplies retail mobile_phone_accessories");ie(D.bicycle,"bicycle bicycle_rental");var $t=[[D.cafe,/\b(coffee|caf[eéè]|espresso|bagels?|tea|donuts?|pastry|bakery|creamery|gelato|chocolates?|juice)(?!\p{L})/iu],[D.salon,/\b(nails?|salon|hair|barber(shop)?)\b/i],[D.bar,/\b(bar|pub|tavern|taproom|brewery|brewing)\b/i],[D.table,/\b(restaurant|diner|taverna|pizza|pizzeria|grill|kitchen|sushi|pho|burgers?|tacos?|taqueria|bistro)\b/i],[D.books,/\b(books?|bookstore|bookshop|stationery)\b/i],[D.desk,/\b(spa|clinic|dental|bank|credit union|tattoo|optical|vision|massage|cleaners|laundromat|cinema|theat(re|er)|law offices?|lawyers?|architects?|architecture|title company|repair|insurance|realty|studio|hotel)\b/i],[D.dress,/\b(boutique|vintage|consignment|shoes?|leathers?|apparel|clothing|fashion)\b/i],[D.gallery,/\b(jewel(l?ery|ers?)|gifts?|flowers?|florist|antiques?|furniture|mattress(es)?|interiors|gallery)\b/i],[D.market,/\b(market|grocery|foods?)\b/i],[D.bicycle,/\b(bikes?|bicycles?)\b/i],[D.goods,/\b(hardware|pharmacy|remedies|trading company|drugs?|toys?|liquor|wines?|music|games?|sports?|mart|supply|store)\b/i]];function _t({kind:o,name:f}){return Et.get(o.split(";")[0])??$t.find(([,i])=>i.test(f))?.[0]??D.any}function nt(o){let f=2166136261;for(let i=0;i<o.length;i++)f=Math.imul(f^o.charCodeAt(i),16777619);return(Math.imul(f^f>>>16,73244475)>>>0)/4294967296}var we=(o,f,i)=>{let d=!1;for(let s=0,c=o.length-1;s<o.length;c=s++){let t=o[s],r=o[c];t.y>-i!=r.y>-i&&f<(r.x-t.x)*(-i-t.y)/(r.y-t.y)+t.x&&(d=!d)}return d},Tt=o=>!o.rough&&!o.open&&!o.gates?.length;function st(o,f,i,d,s,c,t){let r=1/0,h;for(let n of o)if(n.low<=i&&n.high>=i)for(let a=0;a<n.ring.length;a++){let l=n.ring[a],x=n.ring[(a+1)%n.ring.length],w=x.x-l.x,_=l.y-x.y,g=s*_-c*w;if(Math.abs(g)<1e-9)continue;let e=l.x-f,p=-l.y-d,v=(e*_-p*w)/g,E=(e*c-p*s)/g;v>0&&v<r&&E>=0&&E<=1&&(r=v,h=n)}return t!==void 0&&h&&(!Tt(h)||h.low>t)?1/0:r}function Gt(o,f,i=nt(o.id)){let d=_t(o),s=d===D.market||d===D.table||d===D.bicycle;return Math.max(f+.3,(s?5.7:4.2)+1.8*(i*17%1))/2+.6}function It(o,f,i,d,s=[]){let{shop:c,wall:t,x:r,y:h,z:n,nx:a,nz:l,wide:x}=i;if(!Tt(t))return null;let w=nt(c.id),_=h-_e/2,g=Gt(c,x,w),e=-g,p=g;for(let m of d){if(m===i)continue;let k=m.x-r,z=m.z-n,H=k*l-z*a,q=k*a+z*l,C=l*m.nx-a*m.nz,X=k*m.nx+z*m.nz;if(Math.abs(C)<.15&&Math.min(Math.abs(q),Math.abs(X))<1.5){let K=(Math.abs(H)+(x-m.wide)/2)/2-.01;H<0?e=Math.max(e,-K):p=Math.min(p,K)}else if(Math.abs(C)>=.15&&Math.abs(q/C)<=4.05){let K=X/C;K<0?e=Math.max(e,K+.3):p=Math.min(p,K-.3)}}for(let m of s){let k=m.x-r,z=m.z-n,H=k*l-z*a,q=Math.abs(H)-m.wide/2-.1;m.nx*a+m.nz*l<.7||Math.abs(k*a+z*l)>1.5||m.y-m.tall/2>_+.05||(H<0?e=Math.max(e,-q):p=Math.min(p,q))}if(e===-g&&(e+=.6),p===g&&(p-=.6),e>=0||p<=0||p-e<2.2)return null;let v=o.near(r,n,6).filter(({box:m})=>m.min.x<=r+6&&m.max.x>=r-6&&m.min.z<=n+6&&m.max.z>=n-6),E=(m,k=.06)=>o.ground(r+l*m+a*k,n-a*m+l*k),T=m=>{let k=r+l*m,z=n-a*m,H=E(m);for(let q of[H+.6,H+3]){for(let C of v)if(C.low<=q&&C.high>=q&&(we(C.ring,k+a*3,z+l*3)||we(C.ring,k+a*1.5,z+l*1.5)))return!1;if(Math.abs(st(v,k+a*3,q,z+l*3,-a,-l,H)-3)>.04)return!1}return!0};if(t.low>E(0)||!T(0))return null;let b=m=>{let k=Math.sign(m),z=Math.abs(m)+.25;for(let H=0;H<z;H+=.5){let q=Math.min(H+.5,z),C=H;if(!T(k*q)){for(;q-C>.01;){let X=(q+C)/2;T(k*X)?C=X:q=X}return k*Math.max(0,C-.25)}}return m};if(e=b(e),p=b(p),p-e<2.2)return null;let M=m=>{let k=E(0),z=k,H=Math.ceil(Math.abs(m)/.25);return Array.from({length:H+1},(q,C)=>{let X=m*C/(H||1),K=E(X);return k=Math.min(k,K),z=Math.max(z,K),{d:X,sill:k,floor:z}})},N=M(e),U=M(p),y=null,F=U.length-1;for(let m of N){for(;F>=0&&Math.max(m.floor,U[F].floor)-Math.min(m.sill,U[F].sill)>.8;)F--;if(F<0)break;let k=U[F],z=k.d-m.d;if(!(z<2.2)){if(y){let H=z-(y.right-y.left);if(H<-.001||H<.001&&Math.abs(m.d+k.d)>=Math.abs(y.left+y.right))continue}y={left:m.d,right:k.d,sill:Math.min(m.sill,k.sill),floor:Math.max(m.floor,k.floor),top:_,awning:!1}}}if(!y||_-y.floor<2.5)return null;if(w>=.45||/^(bank|theatre|cinema|hotel|lodging|car|motorcycle|storage|tyres)(_|$)/.test(c.kind))return y;let Y=_-.02-Ie-rt,G=y.left+Ve,V=y.right-Ve;if(Y-y.floor<2.4)return y;for(let m of[G,(G+V)/2,V])if(f.edge(r+l*m+a*te,n-a*m+l*te)<=.35)return y;let L=Math.ceil(V-G)*2;for(let m=0;m<=L;m++){let k=G+(V-G)*m/L;for(let z of[te/2,te]){if(Y-E(k,z)<2.4)return y;for(let H of v)if(H.low<=_&&H.high>=Y&&we(H.ring,r+l*k+a*z,n-a*k+l*z))return y}}return y.awning=!0,y}var Bt=`
  attribute vec4 aLocal, aShop;
  attribute vec3 aPaint; attribute float aOpen;
  varying float vOpen;
  varying vec3 vWorld; varying vec4 vLocal; varying float vAway, vDist;
  flat varying vec4 vShop; flat varying vec3 vN, vPaint;
  void main() {
    vWorld = position; vN = normal; vLocal = aLocal; vShop = aShop;
    vPaint = aPaint; vOpen = aOpen;
    vAway = distance(cameraPosition, position);
    vec4 mv = modelViewMatrix * vec4(position, 1.);
    vDist = -mv.z; gl_Position = projectionMatrix * mv;
  }`,Vt=`
  uniform vec3 uSun, uBeam, uShade, uHorizon, uSky, uMid, uGlare, uDisc;
  uniform float uNight, uStorm, uSnow, uFar;
  varying vec3 vWorld; varying vec4 vLocal; varying float vAway, vDist;
  flat varying vec4 vShop; flat varying vec3 vN, vPaint; varying float vOpen;

  float h21(vec2 p) {
    vec3 a = fract(p.xyx * .1031);
    a += dot(a, a.zyx + 31.32);
    return fract((a.x + a.y) * a.z);
  }
  float slab_(vec2 p, vec2 r, float s) { vec2 a = abs(p) - r; return 1. - smoothstep(-s, s, max(a.x, a.y)); }
  float oval_(vec2 p, vec2 r, float s) { return 1. - smoothstep(-s, s, (length(p / r) - 1.) * min(r.x, r.y)); }
  float limb_(vec2 p, vec2 a, vec2 b, float r, float s) {
    vec2 d = b - a, q = p - a;
    return 1. - smoothstep(-s, s, length(q - d * clamp(dot(q, d) / dot(d, d), 0., 1.)) - r);
  }
  vec3 cloth_(float k) {
    return k < .25 ? vec3(.03,.035,.045) : k < .46 ? vec3(.065,.115,.16) : k < .62 ? vec3(.18,.19,.12)
      : k < .77 ? vec3(.26,.08,.05) : k < .88 ? vec3(.38,.23,.12) : vec3(.54,.48,.38);
  }
  #define PUT(colour, much) o = mix(o, vec4(colour, 1.), much)

  // Books, jars and cartons on shelves. From across the street only the case shows.
  vec3 goods_(vec2 p, float k, float s, bool books, bool bottles) {
    vec3 average = bottles ? vec3(.34,.17,.06) : vec3(.165,.12,.085);
    float fade = max(smoothstep(.014,.066,s), smoothstep(17.,27.,vAway));
    if (fade >= 1.) return average;
    float pitch = (books ? .31 : .39) + .1 * k, row = floor(p.y / pitch), y = fract(p.y / pitch);
    float u = (p.x + row * .31) / (books ? .066 : .138), one = h21(vec2(floor(u), row + k * 17.));
    float batch = h21(vec2(floor(u / 3.), row + k * 41.));
    float h = books ? .55 + .4 * one : .48 + .4 * batch, x = abs(fract(u) - .5);
    float wide = books ? .45 : .41 - .23 * (bottles ? 1. : step(.55, batch)) * smoothstep(h - .19, h - .12, y);
    float on = step(.13, batch) * step(.1, one) * step(x, wide) * step(y, h);
    vec3 stock = bottles ? mix(vec3(.084,.14,.065),vec3(.5,.18,.045),one) : cloth_(books ? one : batch);
    stock *= .65 + .42 * one + .42 * step(abs(y - h * .68), books ? .035 : .12);
    vec3 back = bottles ? vec3(1.35,.67,.24) * (1. - y * .86) : vec3(.042,.029,.021);
    vec3 c = mix(back, stock, on) * (.68 + .4 * y - .31 * x);
    return mix(y < .075 ? vec3(.25,.15,.085) : c, average, fade);
  }

  // Two rows, with a passage from the door to the counter.
  vec4 stands_(float kind, vec2 p, bool rear, float r, float s, float aisle, float span, vec3 wood) {
    vec4 o = vec4(0.);
    float y = p.y, a = fract(r * 17.), b = fract(r * 31.);
    if (kind == 11. && rear) kind = 4.;
    bool counter = rear && (kind == 0. || (kind >= 4. && kind <= 6.));
    bool dining = kind == 1. || kind == 5. || kind == 6., books = kind == 7.;
    if (y > (dining && !counter ? 4.6 : 2.24) + s || (!rear && (kind == 0. || kind == 4.))) return o;
    float x, w, k, j;
    if (counter) {
      float halfW = min(span * .46, 1.45 + b);
      x = (p.x - span * .5) * (a < .5 ? -1. : 1.) + (span * .5 - halfW) * .61;
      if (abs(x) > halfW + s || y > 2. + s) return o;
      if (y < 1.025) {
        vec3 front = wood * (.74 + .23 * step(.065,fract(x * 8.))) * (.46 + .54 * smoothstep(.78,1.,1. - abs(y - .55) * .53));
        return vec4(y > .96 ? vec3(.55,.42,.28) : front, 1.);
      }
      w = span; k = a; j = b;
    } else {
      float gap = rear ? .58 : .76, run = (p.x < aisle ? aisle : span - aisle) - gap, fromDoor = abs(p.x - aisle) - gap;
      if (rear && span < 3.85) { run = span; fromDoor = p.x; }
      if (fromDoor < 0. || run < .68) return o;
      float pitch = kind == 11. ? 2.2 : (dining ? 1.83 : 1.44) + .91 * fract(r * 13. + (rear ? .49 : 0.));
      w = run / max(1., floor(run / pitch + .24));
      float u = fromDoor / w;
      k = h21(vec2(floor(u) + (p.x < aisle && run < span ? 7. : 0.) + (rear ? 13. : 0.),r * 57.)); j = fract(k * 21.);
      x = (fract(u) - .5) * w + (k - .5) * clamp(w - 1.78,0.,.65);
    }
    float ax = abs(x), rise = kind == 6. ? .23 : 0., seat = .49 + .1 * b;
    bool solo = w < 1.68;
    float dx = solo ? (j < .5 ? x : -x) + .23 : seat - ax;
    if (dining && !counter) {
      if (w < 1.07) return o;
      if (y > 1.79) {
        if (j < .25 || (rear && a < .6)) return o;
        float dy = y - (2.06 + .42 * b + .13 * j);
        PUT(vec3(.024), slab_(vec2(x,dy - 1.3), vec2(.009,1.3), s));
        float shade = a < .45 ? oval_(vec2(x,dy), vec2(.115,.154), s) : slab_(vec2(x,dy), vec2(.162 - dy * .52,.105), s);
        PUT(dy > -.05 && a > .45 ? wood * .48 : vec3(3.8,2.55,1.35), shade);
        return o;
      }
      y -= rise;
    }
    if (counter) {
      vec2 q = vec2(x + .35, y - 1.025);
      if (kind == 5.) {
        PUT(vec3(.12), slab_(q - vec2(0.,.21), vec2(.42,.21), s));
        PUT(vec3(.52,.47,.39), slab_(q - vec2(0.,.35), vec2(.45,.12), s));
        PUT(vec3(.03), slab_(vec2(abs(q.x) - .19,q.y - .22), vec2(.075,.055), s));
        PUT(vec3(.8,.74,.62), slab_(vec2(abs(q.x) - .19,q.y - .064), vec2(.06,.064), s));
        PUT(vec3(.07), slab_(q - vec2(.61,.19), vec2(.09,.19), s));
        PUT(wood, slab_(q - vec2(.61,.5), vec2(.08 + .28 * (q.y - .38),.13), s));
      } else if (kind == 6.) {
        PUT(vec3(.57,.34,.11), max(slab_(vec2(abs(q.x) - .19,q.y - .18), vec2(.034,.18), s), slab_(q - vec2(0.,.34), vec2(.29,.038), s)));
        PUT(vec3(.085), slab_(vec2(abs(q.x) - .11,q.y - .395), vec2(.034,.11), s));
      } else PUT(vec3(.028), max(slab_(q - vec2(0.,.25), vec2(.28,.17), s), slab_(q, vec2(.036,.14), s)));
    } else if (dining) {
      float tableX = solo ? dx - .44 : x;
      if (rise > 0.) PUT(wood, slab_(vec2(dx,y - .02), vec2(.19,.024), s));
      PUT(wood, slab_(vec2(dx,y - .445), vec2(.21,.029), s));
      PUT(wood * .67, slab_(vec2(dx + .19,y - .69), vec2(rear && b > .5 ? .067 : .024,.27 + .15 * a), s));
      PUT(wood, slab_(vec2(abs(dx) - .17,y - .19), vec2(.021,.25 + rise), s));
      PUT(vec3(.026), slab_(vec2(tableX,y - .32), vec2(.036,.4 + rise), s));
      PUT(wood * 1.6, slab_(vec2(tableX,y - .74), vec2(solo ? .26 : seat - .16,.029), s));
      PUT(vec3(.76,.69,.55), slab_(vec2(tableX + .2 * j - .1,y - .823), vec2(.042,.055), s));
    } else if (kind == 2. || books || kind == 10.) {
      float halfW = min(w * .45, .51 + .38 * j), h = rear ? 1.41 + .79 * k : .5 + .42 * k;
      if (ax > halfW + s || y > h + .47 + s) return o;
      if (y <= h) {
        vec3 stock = wood;
        if (rear && ax < halfW - .045 && y < h - .05) stock = goods_(vec2(x,y), k, s, books, false);
        else stock *= .63 + .34 * smoothstep(.0,.14,h - y) + .26 * step(halfW - .056,ax);
        return vec4(y > h - .046 ? wood * 1.8 : stock, 1.);
      }
      if (rear) return o;
      float pitch = kind == 10. ? .17 : .26, u = (x + halfW) / pitch, v = h21(vec2(floor(u),k * 9.)), off = (fract(u) - .5) * pitch;
      if (v > .16 && u >= 0. && (floor(u) + 1.) * pitch <= halfW * 2.) {
        if (books) {
          PUT(cloth_(v), slab_(vec2(off,y - h - .155), vec2(.106,.155), s));
          PUT(vec3(.74,.65,.49), slab_(vec2(off,y - h - .225), vec2(.073,.018), s));
        } else if (kind == 2.) {
          float tall = .14 + .29 * v;
          PUT(cloth_(j) * (.93 - off * 2.), slab_(vec2(off,y - h - tall * .5), vec2(.093,tall * .5), s));
          PUT(vec3(.62,.55,.42), slab_(vec2(off,y - h - tall * .63), vec2(.085,.048), s));
        } else PUT(mix(vec3(.2,.28,.055),vec3(.55,.14,.042),j) * (.65 + v), oval_(vec2(off,y - h - .065), vec2(.085,.072 + .035 * v), s));
      }
      o = mix(o, vec4(vec3(.17,.11,.065),1.) * slab_(vec2(x,y - h - .13),vec2(halfW,.13),s) * .66, smoothstep(17.,27.,vAway));
    } else if (kind == 11.) {
      if (w < 1.46) return o;
      vec2 q = vec2(x * (p.x < aisle ? 1. : -1.),y - .61) / min(1.,w * .49);
      if (q.y < 0.) return vec4(wood * (q.y > -.05 ? 1.6 : .7),1.);
      float radius = length(vec2(abs(q.x) - .54,q.y - .35));
      vec3 dark = vec3(.012), paint = j < .5 ? vec3(.74,.12,.024) : vec3(.015,.32,.35);
      PUT(dark, 1. - smoothstep(-s,s,abs(radius - .316) - .036));
      PUT(vec3(.31), 1. - smoothstep(-s,s,abs(radius - .285) - .008));
      vec2 hub = vec2(-.54,.35), crank = vec2(-.1,.31), saddle = vec2(-.23,.79), head = vec2(.34,.88);
      PUT(dark, max(limb_(q,saddle,vec2(-.27,.96),.02,s),limb_(q,head,vec2(.31,1.09),.021,s)));
      PUT(dark, max(slab_(q - vec2(-.28,.96),vec2(.135,.033),s),slab_(q - vec2(.36,1.09),vec2(.082,.027),s)));
      PUT(paint, max(limb_(q,hub,crank,.018,s),limb_(q,hub,saddle,.018,s)));
      PUT(paint, max(limb_(q,saddle,head,.025,s),limb_(q,saddle,crank,.029,s)));
      PUT(paint, max(limb_(q,crank,head,.045,s),limb_(q,head,vec2(.54,.35),.027,s)));
      PUT(dark, oval_(q - crank,vec2(.093),s));
    } else if (kind == 3.) {
      #ifndef SMALL
      if (rear == (p.x < aisle && a > .58 && span >= 3.85)) {
        vec3 top = cloth_(k), trousers = cloth_(j);
        PUT(wood, slab_(vec2(x,y - .09), vec2(.36,.09), s));
        x -= (j - .5) * .21 * clamp(y - .18,0.,.92); ax = abs(x);
        PUT(trousers, slab_(vec2(ax - .09 - .07 * (.96 - y),y - .59), vec2(.052 + .025 * y,.41), s));
        if (j > .55) PUT(top * .8, slab_(vec2(x,y - .9), vec2(.19 + .24 * (1.1 - y),.25), s));
        PUT(top * .65, slab_(vec2(ax - .224 - .08 * (1.5 - y),y - 1.28), vec2(.05,.29), s));
        PUT(top * (1. - .23 * step(x,.0)), slab_(vec2(x,y - 1.29), vec2(.165 + .2 * abs(y - 1.2),.28), s));
        PUT(vec3(.62,.57,.5), max(slab_(vec2(x,y - 1.61), vec2(.05,.06), s), oval_(vec2(x,y - 1.76), vec2(.085,.125), s)));
        return o;
      }
      #endif
      float rail = min(.8,w * .42), hook = x * 11., fold = h21(vec2(floor(hook),r * 40.));
      PUT(vec3(.32), max(slab_(vec2(x,y - 1.74), vec2(rail,.017), s), slab_(vec2(ax - rail,y - .87), vec2(.017,.87), s)));
      if (ax < rail - .045) {
        if (fold > .1) {
          PUT(vec3(.16), slab_(vec2((fract(hook) - .5) * .09,y - 1.66), vec2(.009,.08), s));
          PUT(cloth_(fract(floor(hook * .31) * .3 + j)) * (.62 + .47 * fold), slab_(vec2(0.,y - 1.24 + .15 * fold), vec2(1.,.38 + .15 * fold), s));
        }
        o = mix(o, vec4(.15,.11,.09,1.) * slab_(vec2(x,y - 1.16),vec2(rail,.46),s), smoothstep(17.,27.,vAway));
      }
    } else if (kind == 8.) {
      if (rear) {
        float rim = max(ax - .42, abs(y - 1.52) - .64);
        PUT(rim > -.035 ? vec3(1.65,1.32,.94) : vec3(.24,.3,.32) * (.65 + .4 * step(.3,y - x)), 1. - smoothstep(-s,s,rim));
        PUT(wood, slab_(vec2(x,y - .46), vec2(.47,.46), s));
      } else {
        PUT(vec3(.32), max(slab_(vec2(x,y - .26), vec2(.052,.26), s), slab_(vec2(x - .23,y - .16), vec2(.29,.023), s)));
        PUT(vec3(.032), max(slab_(vec2(x,y - .49), vec2(.27,.09), s), slab_(vec2(x + .22,y - .78), vec2(.07,.29), s)));
      }
    } else if (kind == 9.) {
      float h = .66 + .43 * k, dy = y - h, belly = .12 + .1 * j;
      PUT(vec3(.57,.53,.45), slab_(vec2(x,y - h * .5), vec2(.3,h * .5), s));
      PUT(cloth_(j) * (1.35 - x * 2.), max(oval_(vec2(x,dy - .2), vec2(belly,.22), s), slab_(vec2(x,dy - .37), vec2(.076,.11 + .22 * k), s)));
    }
    return o;
  }
  #undef PUT

  // Panels continue around both sides of the room.
  vec3 panel_(vec2 p, float kind, float r, float s, vec3 wood) {
    float a = fract(r * 11.), u = p.x / (1.67 + 1.12 * a) + r, k = h21(vec2(floor(u),r * 19.));
    float x = fract(u) - .5, ax = abs(x), y = p.y;
    vec3 wall = mix(vec3(.66,.56,.43), a < .5 ? vec3(.14,.21,.18) : vec3(.4,.18,.108), fract(r * 37.));
    if (y < .91) return wood * (.66 + .4 * step(.06,fract(p.x * 7.))) * (.55 + .45 * y);
    vec2 q = vec2(x * 2., y - 1.68);
    if (kind == 0. || kind == 2. || kind == 6. || kind == 7. || kind == 10.) {
      if (ax < .44 && y < 2.42) return goods_(p, k, s, kind == 7., kind == 6.);
    } else if (kind == 1. || kind == 5.) {
      q.y -= kind == 5. ? .35 : .06;
      vec2 board = kind == 5. ? vec2(.81,.4) : vec2(.41,.53);
      if (mod(floor(u), 3.) < 1.) {
        wall = mix(wall, wood, slab_(q,board,s));
        wall = mix(wall, vec3(.05,.085,.072), slab_(q,board - .045,s));
      }
    } else if (kind == 9.) {
      vec2 halfSize = r < .5 ? vec2(.32 + .16*k,.64) : vec2(.75,.32 + .13*k);
      vec2 edge = abs(q) - halfSize;
      float rim = max(edge.x,edge.y);
      if (rim < s) {
        vec2 uv = q / halfSize, at = uv - vec2(1.6*k - .8,1.8*a - .9);
        float sweep = mod(floor(u),2.) < 1. ? length(at) : max(abs(at.x),abs(at.y));
        vec3 art = mix(vec3(.75,.61,.42),cloth_(fract(k*5.)),step(sweep,.42 + .5*r));
        if (uv.y < (a - .5)*uv.x + k - .64) art = mix(art,cloth_(fract(k*3. + r)),.79);
        wall = mix(wall, rim > -.035 ? wood : rim > -.093 ? vec3(.8,.76,.66) : art, 1. - smoothstep(-s,s,rim));
      }
    } else if (kind == 11.) {
      wall = mix(vec3(.026),wall,smoothstep(.025,.04 + s,abs(length(q) - .34)));
    } else if ((kind == 8. || kind == 3.) && k > .23 && ax < .23 && y < 2.32) {
      wall = ax > .21 || y > 2.27 ? wood : vec3(.26,.34,.36) + .13 * step(.42,fract(x - y*.54));
    }
    vec2 spot = vec2(x * 4., (y - 2.14) * .78);
    return wall * (.53 + 1.23 / (1. + 2.7 * dot(spot,spot)));
  }

  // Stop the ray at the first wall, floor or ceiling. Furniture can only be closer.
  vec3 store_(vec2 q, vec2 size, vec3 d, float kind, float r, float s, float aisle) {
    float a = fract(r * 7.3), b = fract(r * 19.3), deep = 4.85 + 2.25 * a, dz = max(-d.z,.0001);
    vec2 e = vec2(abs(d.x) < .0001 ? .0001 : d.x, abs(d.y) < .0001 ? .0001 : d.y);
    vec2 t2 = (step(0.,e) * size - q) / e;
    float tb = deep / dz, t = min(tb,min(t2.x,t2.y));
    vec3 wood = mix(vec3(.32,.155,.073),vec3(.055,.042,.038),b);
    vec4 seen = vec4(0.);
    #ifdef SMALL
    bool rear = kind == 0. || kind == 4.;
    float to = (rear ? 2.72 : 1.1) / dz;
    if (to < t) {
    #else
    for (int i = 0; i < 2; i++) {
      bool rear = i == 1;
      float to = (rear ? 2.72 + 1.28 * b : .68 + .72 * fract(r * 29.)) / dz;
      if (to >= t) break;
    #endif
      vec2 at = q + d.xy * to;
      vec4 o = stands_(kind, at, rear, r, s, aisle, size.x, wood);
      o.rgb *= (rear ? .82 : 1.17) * (.59 + .41 * smoothstep(.0,1.2,at.y));
      seen += o * (1. - seen.a);
      if (seen.a > .995) return seen.rgb;
    }
    vec3 p = vec3(q,0.) + d * t, c;
    if (t == t2.y) {
      if (e.y > 0.) {
        vec2 g = abs(fract(p.xz / vec2(1.65 + a,1.6 + b)) - .5);
        c = wood + .085 + vec3(3.2,2.7,2.) * (1. - smoothstep(.055 - s,.055 + s,length(g)));
      } else {
        c = mix(wood,vec3(.42,.36,.29),a) * (.77 + .3 * h21(vec2(floor(p.x * 6.),floor(p.z * .7 + p.x))));
        c *= .55 + .45 * smoothstep(.0,.64,min(min(p.x,size.x - p.x),deep + p.z));
      }
    } else {
      c = panel_(t == tb ? p.xy : vec2(e.x < 0. ? -deep - p.z : size.x + deep + p.z,p.y), kind, r, s, wood);
      c *= (t == tb ? 1. : .8) * (.57 + .43 * smoothstep(0.,.6,min(size.y - p.y,p.y)));
    }
    return seen.rgb + (1. - seen.a) * c * (.36 + .64 * exp(-t * .21));
  }

  vec3 pane_(vec2 p, vec2 size, vec3 d, vec3 eye, float aisle, float s) {
    float r = vShop.y, light = fract(r * 47.);
    vec3 room = store_(p, size, d, vShop.x, r, s, aisle);
    // Compress the brightest lamps before converting the room to display colors.
    room = pow(max(room,vec3(0.)) / (1. + room), vec3(1. / 2.2));
    vec3 day = (.54 + .21 * uShade) * (1. - .12 * uStorm);
    // Lit while the shop is open and dark while it is closed. Where nobody knows the hours, which rooms are lit is made up.
    float on = vOpen > .75 ? 1. : vOpen < .25 ? .07 : light < .14 ? .25 : .55 + light * .2;
    vec3 night = vec3(1.,.83,.65) * on * (vOpen > .75 ? .88 + light * .32 : 1.);
    room *= mix(day,night,uNight);
    vec3 reflected = reflect(-eye, vN);
    float rise = reflected.y;
    vec3 sky = mix(mix(uHorizon,uMid,smoothstep(0.,.55,rise)),uSky,smoothstep(.5,1.1,rise) * (1. - uStorm));
    sky = mix(sky,uHorizon * .95,uStorm * .6) * mix(.36,1.,smoothstep(-.08,.28,rise));
    float fresnel = mix(.12,.9,pow(1. - clamp(-d.z,0.,1.),4.));
    vec3 glass = mix(room,sky,fresnel * (1. - .78 * uNight));
    glass += uGlare * pow(max(dot(reflected,uDisc),0.),32.) * .16 * (1. - uStorm) * (1. - uNight);
    if (vShop.w > .5) glass *= .81 + .19 * smoothstep(.2,1.4,size.y - p.y);
    return glass;
  }

  vec3 window_(vec2 p, vec2 size, vec3 light, float s) {
    float r = vShop.y, width = size.x, edge = min(p.x,width - p.x);
    vec3 stone = vec3(.49,.46,.41), frame = vPaint;
    if (p.y < 0.) return stone * light;
    float panes = max(1.,floor((width - 1.27) / 1.4 + .5)), bay = (width - 1.27) / panes;
    float aisle = .16 + .475 + bay * floor(fract(r * 31.) * (panes + 1.));
    float dx = p.x - aisle, across = abs(dx) - .475;
    float bar = abs(fract(across / bay + .5) - .5) * bay;
    float rails = min(abs(p.y - 2.45),size.y - p.y - .035);
    float clear = min(edge - .16, min(rails,across < 0. ? -across : bar) - .03);
    vec3 eye = normalize(cameraPosition - vWorld);
    vec3 d = vec3(dot(-eye.xz,vec2(vN.z,-vN.x)), -eye.y, -dot(eye,vN));
    float pull = 0.;
    if (across < 0. && p.y < 2.23) {
      // The door is set back. Its jamb hides part of the pane from the side.
      vec2 door = vec2(dx,p.y) + d.xy * (.14 / max(.001,-d.z));
      float rim = min(.475 - abs(door.x),2.2 - door.y);
      clear = min(clear,min(rim - .055,door.y - .16));
      frame *= rim < 0. ? .58 : .9;
      vec2 handle = door - vec2(.32,1.07);
      pull = max(slab_(handle,vec2(.023,.29),s),slab_(vec2(handle.x,abs(handle.y) - .25),vec2(.048,.032),s));
    } else if (across >= 0.) {
      clear = min(clear,p.y - .45);
      if (p.y < .39 && edge > .16) frame = r < .38 ? stone : frame * 1.32;
    }
    vec3 c = frame * light;
    if (clear > -s) {
      vec3 glass = pane_(p,size,d,eye,aisle,s);
      c = mix(c,glass,smoothstep(-s,s,clear));
    }
    return mix(c,vec3(.84,.81,.74) * light + .09,pull);
  }

  void main() {
    vec2 pixel = fwidth(vLocal.xy);
    float s = clamp(max(pixel.x,pixel.y) * .6,.002,.12);
    if (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) < smoothstep(${(ce*.72).toFixed(1)}, ${(ce-3).toFixed(1)}, vAway)) discard;
    float face = vShop.z;
    vec3 n = gl_FrontFacing ? vN : -vN;
    float sun = max(dot(n,uSun),0.) * (1. - uStorm * .75);
    vec3 light = uShade * mix(vec3(.50,.54,.62),vec3(.64,.68,.75),.5 + .5 * n.y) + uBeam * sun * .62;
    light += vec3(.41,.27,.14) * uNight;
    vec3 c = vPaint * light;
    if (face == 0.) c = window_(vLocal.xy,vLocal.zw,light,s);
    if (face >= 2.) {
      vec3 cloth = vPaint;
      if (vShop.w > .5 && face != 4.) {
        float pitch = (vLocal.z - .3) / (2. * floor((vLocal.z - .3) / .68) + 1.);
        float stripe = abs(fract((vLocal.x - .15) / (2. * pitch) - .25) - .5);
        float aa = clamp(pixel.x / (4. * pitch),.001,.49);
        cloth = mix(cloth,vec3(.91,.89,.84),smoothstep(.25 - aa,.25 + aa,stripe));
      }
      if (face == 2. && gl_FrontFacing) cloth = mix(cloth,vec3(.94,.96,1.),uSnow * .65);
      c = cloth * light * (gl_FrontFacing ? 1. : .68) * (1. - .14 * uStorm * (1. - uSnow));
    }
    gl_FragColor = vec4(mix(c,uHorizon,smoothstep(uFar * .32,uFar * 1.25,vDist)),1.);
  }
`,Be=18,be=42*Be;function Xt(o,f,i,d,s,c){let{x:t,z:r,nx:h,nz:n,shop:a}=i,{left:l,right:x,sill:w,floor:_,top:g,awning:e}=d,p=x-l,v=w-.05,E=nt(a.id),T=_t(a),b=q=>new se(q),M=E*41%1,N=M<.16?b(2369066):M<.32?b(4796196):b(s).multiplyScalar(.45),U=b(zt[Math.floor(E*103%1*zt.length)]),y=f*be,F=(q,C,X,K,ze,Pe)=>{let We=q>=2?U:N,he=q>=2?+(E*67%1<.5):Number(e);for(let[Se,Re,xe]of Pe?[X,K,ze,X,ze,Pe]:[X,K,ze])o[y++]=t+n*Se+h*xe,o[y++]=Re,o[y++]=r-h*Se+n*xe,C.toArray(o,y),y+=3,o[y++]=Se-l,o[y++]=Re-_,o[y++]=p,o[y++]=g-_,o[y++]=T,o[y++]=E,o[y++]=q,o[y++]=he,We.toArray(o,y),y+=3,o[y++]=c},Y=new ve(h,0,n),G=new ve(n,0,-h),V=G.clone().negate();if(F(0,Y,[l,v,.06],[x,v,.06],[x,g,.06],[l,g,.06]),F(1,V,[l,v,0],[l,v,.06],[l,g,.06],[l,g,0]),F(1,G,[x,v,.06],[x,v,0],[x,g,0],[x,g,.06]),F(1,new ve(0,1,0),[l,g,0],[l,g,.06],[x,g,.06],[x,g,0]),!e)return;let L=l+Ve,m=x-Ve,k=g-.02,z=k-Ie,H=new ve(h*Ie,te-.06,n*Ie).normalize();F(2,H,[L,k,.06],[L,z,te],[m,z,te],[m,k,.06]),F(3,Y,[L,z-rt,te],[m,z-rt,te],[m,z,te],[L,z,te]),F(4,V,[L,z,.06],[L,z,te],[L,k,.06]),F(4,G,[m,z,te],[m,z,.06],[m,k,.06])}function Pt(o,f,i,d,s,c,t,r,h,n=()=>.5,a=()=>{}){let l=new Float32Array(c.length*be),x=new bt(l,Be).setUsage(Fe),w=new qe,_=new Set;for(let[b,M,N]of[["position",3,0],["normal",3,3],["aLocal",4,6],["aShop",4,10],["aPaint",3,14],["aOpen",1,17]])w.setAttribute(b,new yt(x,M,N));let g=new Le({vertexShader:Bt,fragmentShader:Vt,uniforms:d,defines:s?{SMALL:1}:{},side:Ue}),e=new Ne(w,g);e.visible=!1,e.frustumCulled=!1,e.renderOrder=11,o.add(e);let p=!1,v=b=>{x.addUpdateRange(b*be,be),x.needsUpdate=!0},E=b=>{_.delete(b),l.fill(0,b*be,(b+1)*be),v(b)},T=b=>{E(b),_.add(b)};return{clear:E,replace:T,light(b){let M=n(b),N=b*be;for(let U=N+Be-1;U<N+be;U+=Be)l[U]=M;v(b)},changed(b){c.forEach((M,N)=>{M&&!_.has(N)&&Math.abs(b.x-M.x)<9&&Math.abs(b.z-M.z)<9&&T(N)})},follow(b,M){if(p||(p=!0,b.compileAsync?b.compileAsync(e,new xt,o).then(()=>{e.visible=!0},y=>console.error("Could not draw the shop windows",y)):e.visible=!0),!M||!_.size)return;let N=performance.now()+1.5,U=0;for(let y of _){if(U++>=3||performance.now()>=N)break;_.delete(y);let F=c[y],Y=[],G=Math.floor(F.x/12),V=Math.floor(F.z/12);for(let m=G-1;m<=G+1;m++)for(let k=V-1;k<=V+1;k++){let z=t.get(`${m},${k}`);z&&Y.push(...z)}let L=It(f,i,F,Y,h?.(F.x,F.z));L&&(Xt(l,y,F,L,r(F.shop.kind),n(y)),v(y)),a(y,!!L)}},dispose(){e.removeFromParent(),w.dispose(),g.dispose()}}}function so(o,f,i){let d=[];for(let s of o.near(f,i,25)){let c=(f-s.ax)*s.dx+(i-s.az)*s.dz;if(c<0||c>s.long)continue;let t=(f-s.ax)*s.dz-(i-s.az)*s.dx,r=Math.abs(t)-s.width/2;if(!(r<0||r>16)){for(let h of d){let n=s.dx*h.dx+s.dz*h.dz;if(Math.abs(n)<.97||s.road===h.road)continue;let a=(f-h.ax)*h.dz-(i-h.az)*h.dx;if(t*a*n<0&&r+Math.abs(a)-h.width/2<=16)return!0}d.push(s)}}return!1}var ye=40,Rt=16;function At(o){let f=(t,r)=>Math.abs(t)<32768&&Math.abs(r)<32768?t*65536+r:`${t},${r}`,i=new Map,d=[];o.forEach((t,r)=>{let h=t[0],n=0;for(let a=3;a+1<t.length;a+=2){let l=t[a-2]/2,x=-t[a-1]/2,w=t[a]/2,_=-t[a+1]/2,g=Math.hypot(w-l,_-x);if(g<.01)continue;let e={road:r,width:h,ax:l,az:x,dx:(w-l)/g,dz:(_-x)/g,from:n,long:g};n+=g,d.push(e);for(let p=Math.floor(Math.min(l,w)/ye);p<=Math.floor(Math.max(l,w)/ye);p++)for(let v=Math.floor(Math.min(x,_)/ye);v<=Math.floor(Math.max(x,_)/ye);v++){let E=f(p,v),T=i.get(E);T?T.push(e):i.set(E,[e])}}});let s=(t,r,h,n=!1)=>{let a=new Set;for(let l=Math.floor((t-h)/ye);l<=Math.floor((t+h)/ye);l++)for(let x=Math.floor((r-h)/ye);x<=Math.floor((r+h)/ye);x++)for(let w of i.get(f(l,x))??[])(!n||w.width>=9&&w.width!==Rt)&&a.add(w);return a},c=(t,r,h)=>{let n=Math.max(0,Math.min(t.long,(r-t.ax)*t.dx+(h-t.az)*t.dz));return Math.hypot(t.ax+t.dx*n-r,t.az+t.dz*n-h)};return{near:s,away:c,pieces:d,edge(t,r,h=-1){let n=40;for(let a of s(t,r,40))a.road!==h&&(n=Math.min(n,c(a,t,r)-a.width/2));return n},crossings(t){let r=new Map,h=a=>a.width>=9&&a.width!==Rt,n=a=>(Math.atan2(a.dz,a.dx)%Math.PI+Math.PI)%Math.PI;for(let a of t)if(h(a))for(let l of s(a.ax+a.dx*a.long/2,a.az+a.dz*a.long/2,a.long/2+1,!0)){if(l.road===a.road)continue;let x=a.dx*l.dz-a.dz*l.dx,w=l.ax-a.ax,_=l.az-a.az,g=(w*l.dz-_*l.dx)/x,e=(w*a.dz-_*a.dx)/x;if(Math.abs(x)<.5||g<-1.5||g>a.long+1.5||e<-1.5||e>l.long+1.5)continue;let p=r.get(a.road)??[],v=a.from+g,E=p.find(T=>Math.abs(T.at-v)<6);E?E.half=Math.max(E.half,l.width/2):p.push({at:v,half:l.width/2,first:n(a)<n(l)}),r.set(a.road,p)}return r}}}var Me=256,le=128,Ce=2*Me/le,it=-500,Te=6,lt=2;function Zt(o,f,i){return Math.min(3,Math.max(1,.8/Math.max(o.r,o.g,o.b,.01)))*Math.pow(f,-.25)*(1+Math.max(0,i-8)/12)}var Ht=.6;function Yt(o,f){let i=new Map;for(let d of o){let s=`${Math.round(d.x/Ht)},${Math.round(d.z/Ht)}`,c=i.get(s);c?c.push(d):i.set(s,[d])}return[...i.values()].map(d=>{let s={x:0,y:0,z:0,width:0,color:new se(0,0,0)},c=0;for(let t of d){let{r,g:h,b:n}=t.color,a=Math.max(r,h,n,.001),l=a*(.15+(a-Math.min(r,h,n))/a);c+=l,s.x+=t.x*l,s.y+=t.y*l,s.z+=t.z*l,s.width=Math.max(s.width,t.width),s.color.add(t.color.clone().multiplyScalar(l))}return s.x/=c,s.y/=c,s.z/=c,s.color.multiplyScalar(1/c*Math.min(1.75,1+.25*(d.length-1))),{...s,counts:Zt(s.color,s.width,s.y-f(s.x,s.z))}})}function lo(o,f,i){let d=[];for(let c of o.boards??[]){let[t,r]=f(c.at),h=c.out*Math.PI/180,n=Math.sin(h),a=-Math.cos(h),l=c.hang==="blade"?.12+c.size[0]/2:.14;d.push({x:t+n*l,z:r+a*l,y:i(t+n,r+a)+c.up+c.size[1]/2,width:Math.max(.5,Math.min(4,c.size[0]/2)),color:new se(c.colors[c.look==="edge"?1:0]).multiplyScalar(c.glow??1)})}let s=Yt(d,i);for(let c of o.fronts??[]){let t=f(c.from),r=f(c.to),h=(t[0]+r[0])/2,n=(t[1]+r[1])/2;s.push({x:h,z:n,y:i(h,n)+c.high/2,width:Math.min(4,Math.max(.5,Math.hypot(t[0]-r[0],t[1]-r[1])/2)),color:new se(c.color).multiplyScalar(c.glow??1),counts:lt})}for(let c of o.screens??[]){let t=f(c.from),r=f(c.to),h=(t[0]+r[0])/2,n=(t[1]+r[1])/2;c.colors.length&&!c.quiet&&s.push({x:h,z:n,y:i(h,n)+(c.low+c.high)/2,width:Math.min(4,Math.max(.5,Math.hypot(t[0]-r[0],t[1]-r[1])/2)),color:new se(c.colors[0])})}for(let c of o.pylons??[]){let[t,r]=f(c.at),h=c.turn*Math.PI/180,n=-Math.cos(h),a=-Math.sin(h),l=Math.sin(h),x=-Math.cos(h);for(let w of c.boxes)w.glow&&w.glow>0&&s.push({x:t+n*(w.x??0)+l*(w.y??0),z:r+a*(w.x??0)+x*(w.y??0),y:i(t,r)+(w.low+w.high)/2,width:Math.min(4,Math.max(.5,w.w/2)),color:new se(w.color).multiplyScalar(w.glow)})}return s}var Ot=80,Ut=.65;function Ft(o,f,i){let d=[];for(let t of o){let r=i(t);if(r>=Ot||d.length>f&&r>=d[f].away)continue;let h=d.length;for(;h>0&&d[h-1].away>r;)h--;d.splice(h,0,{one:t,away:r}),d.length>f+1&&d.pop()}let s=d[f]?.away??Ot,c=Math.max(1,s*.2);return d.slice(0,f).map(({one:t,away:r})=>[t,Math.min(1,(s-r)/c)])}var qt=(o,f,i)=>Math.max(0,Math.min(1,((f-o.x)*o.sin+(i-o.z)*o.cos)/Math.max(Math.hypot(o.x-f,o.z-i),.001)/.45));function co(o,f,i,d){let s=Ft(o,6,t=>Math.hypot(t.x-i,t.z-d)*(t.counts??1)).map(([t,r])=>({...t,color:t.color.clone().multiplyScalar(r)})),c=Ft(f,2,t=>t.y>it&&qt(t,i,d)>0?Math.hypot(t.x-i,t.z-d):1/0).map(([t,r])=>{let h=Math.cos(t.pitch),n=Math.sin(t.pitch),a=h*(t.long-.14)-n*Ut;return{x:t.x+t.sin*a,y:t.y+h*Ut+n*(t.long-.14),z:t.z+t.cos*a,width:.8,color:new se(1,.94,.8).multiplyScalar(qt(t,i,d)*r)}});return[...s,...c]}function fo(o,f,i){let d=o(f-Te,i),s=o(f+Te,i),c=o(f,i-Te),t=o(f,i+Te);return[(s-d)/(2*Te),(t-c)/(2*Te),(d+s+c+t)/4-o(f,i)]}function Kt(o,f,i){let d=new Float32Array(le*le).fill(it),s=f-Me,c=i-Me;for(let{ring:t,box:r,high:h,open:n}of o){if(n||r.max.x<s||r.min.x>f+Me||r.max.z<c||r.min.z>i+Me)continue;let a=Math.max(0,Math.ceil((r.min.z-c)/Ce-.5)),l=Math.min(le-1,Math.floor((r.max.z-c)/Ce-.5));for(let x=a;x<=l;x++){let w=-(c+(x+.5)*Ce),_=[];for(let g=0,e=t.length-1;g<t.length;e=g++){let p=t[g],v=t[e];p.y>w!=v.y>w&&_.push((v.x-p.x)*(w-p.y)/(v.y-p.y)+p.x)}_.sort((g,e)=>g-e);for(let g=0;g+1<_.length;g+=2)for(let e=Math.max(0,Math.ceil((_[g]-s)/Ce-.5));e<=Math.min(le-1,Math.floor((_[g+1]-s)/Ce-.5));e++)d[x*le+e]=Math.max(d[x*le+e],h)}}return d}function ho(o=!1){let f=new Uint16Array(le*le).fill(Je.toHalfFloat(it)),i=new Ge(f,le,le,mt,dt);i.minFilter=i.magFilter=$e,i.needsUpdate=!0;let d=new ve(0,0,Me),s=Array.from({length:8},()=>new vt),c=Array.from({length:8},()=>new ve),t={value:0};return{uniforms:{uRoofs:{value:i},uRoofsAt:{value:d},...o?{}:{uNightSources:{value:s},uNightColors:{value:c},uNightCount:t}},lights(r){t.value=Math.min(s.length,r.length);for(let h=0;h<t.value;h++){let n=r[h];s[h].set(n.x,n.y,n.z,n.width),c[h].set(n.color.r,n.color.g,n.color.b)}},dark(){t.value=0},draw(r,h,n){d.set(h,n,Me),Kt(r,h,n).forEach((a,l)=>{f[l]=Je.toHalfFloat(a)}),i.needsUpdate=!0},dispose(){i.dispose()}}}var Jt=.35,fe=4,ke=768,de=96,ge=48,Qt=[[/^(cafe|coffee|tea|bakery|pastry|ice_cream|confectionery|chocolate)$/,"#6b4128"],[/^(bar|pub|nightclub|alcohol|wine|cinema|theatre|music)$/,"#4a3570"],[/^(restaurant|fast_food|food_court|deli|butcher|seafood)$/,"#a8382a"],[/^(supermarket|convenience|greengrocer|pharmacy|chemist|variety_store|department_store|cannabis)$/,"#2c6a4a"],[/^(bank|dry_cleaning|laundry|copyshop|travel_agency|ticket|storage_rental|car_repair|car|tailor|optician|hairdresser|beauty|massage|tattoo|cosmetics)$/,"#31404c"]],Nt=o=>Qt.find(([f])=>f.test(o))?.[1]??"#1f5273",go=(o,f)=>At([...o,...f.walk.map(([,...i])=>[0,...i]),...f.plazas.map(i=>[0,...i,i[0],i[1]])]),Ct=o=>!o.level||o.level.split(";").some(f=>f.trim()==="0"),Wt=(o,f)=>`${Math.floor(o/12)},${Math.floor(f/12)}`;function eo(o,f,i,[d,s],c,t){if(!Ct(i))return null;let r=e=>Math.floor(e/12),h=o.near(d,s,22).filter(e=>!e.site),n=o.ground(d,s),a=t?.(d,s)??[],l=e=>{for(let p=-1;p<=1;p++)for(let v=-1;v<=1;v++)for(let E of c.get(`${r(e.x)+p},${r(e.z)+v}`)??[]){let T=E.x-e.x,b=E.z-e.z,M=Math.abs(T*e.nz-b*e.nx),N=Math.abs(T*e.nx+b*e.nz);if(M<(E.wide+e.wide)/2+.25&&N<1.5||Math.abs(E.nx*e.nx+E.nz*e.nz)<.9&&Math.hypot(T,b)<Math.max(E.wide,e.wide)/2+.3)return!1}return!a.some(p=>p.nx*e.nx+p.nz*e.nz>.7&&Math.abs((p.x-e.x)*e.nx+(p.z-e.z)*e.nz)<1.5&&Math.abs((p.x-e.x)*e.nz-(p.z-e.z)*e.nx)<(p.wide+e.wide)/2+.25)},x=h.filter(e=>!e.rough&&e.low<n+1.5&&e.high>n+2.9).map(e=>({solid:e,apart:we(e.ring,d,s)?0:Math.min(...e.ring.map((p,v)=>{let E=e.ring[(v+1)%e.ring.length],T=E.x-p.x,b=E.y-p.y,M=Math.max(0,Math.min(1,((d-p.x)*T+(-s-p.y)*b)/(T*T+b*b||1)));return Math.hypot(p.x+T*M-d,p.y+b*M+s)}))})).filter(e=>e.apart<15).sort((e,p)=>e.apart-p.apart),w=Math.min(6,Math.max(2.2,.75+i.name.length*.3)),_=w/2+Jt,g=[];for(let{solid:e,apart:p}of x){let{ring:v}=e,E=Math.sign(v.reduce((T,b,M)=>{let N=v[(M+1)%v.length];return T+b.x*N.y-N.x*b.y},0))||1;for(let T=0;T<v.length;T++){let b=v[T],M=v[(T+1)%v.length],N=M.x-b.x,U=b.y-M.y,y=Math.hypot(N,U);if(y<_*2)continue;let F=N/y,Y=U/y,G=-Y*E,V=F*E,L=Math.min(y-_,Math.max(_,(d-b.x)*F+(s+b.y)*Y)),m=Math.hypot(b.x+F*L-d,-b.y+Y*L-s);if(m>45)continue;let k=Math.min(40,Math.max(0,f.edge(b.x+F*L+G*2,-b.y+Y*L+V*2)));for(let z=0;z<60;z++){let H=L+(z%2?1:-1)*Math.ceil(z/2)*.7;if(H<_||H>y-_)continue;let q=b.x+F*H,C=-b.y+Y*H,X={shop:i,wall:e,x:q,y:Math.min(o.ground(q+G,C+V)+4.08,e.high-.5),z:C,nx:G,nz:V,wide:w};if(l(X)){g.push({s:X,score:m+Math.abs(H-L)+k*.7+(k>14?35:0)+(e===x[0].solid?0:12+p)});break}}}}g.sort((e,p)=>e.score-p.score);for(let{s:e}of g.slice(0,5)){let p=o.near(e.x,e.z,10).filter(M=>!M.site),v=p.filter(M=>M.low<=e.y&&M.high>=e.y),E=[0,-w/2,w/2].map(M=>{let N=e.x-e.nz*M,U=e.z+e.nx*M;return v.some(y=>we(y.ring,N+e.nx*3,U+e.nz*3)||we(y.ring,N+e.nx*1.5,U+e.nz*1.5))?0:st(p,N+e.nx*3,e.y,U+e.nz*3,-e.nx,-e.nz)});if(E.some(M=>M<1||M>5.5||Math.abs(M-E[0])>.12))continue;e.x+=e.nx*(3-E[0]),e.z+=e.nz*(3-E[0]);let T=Wt(e.x,e.z),b=c.get(T);return b?b.push(e):c.set(T,[e]),e}return null}var Lt=[[-1,0],[1,0],[1,1],[-1,0],[1,1],[-1,1]],to=`
  attribute vec2 aAt; attribute vec3 aOut; varying vec2 vAt; varying vec3 vOut; varying float vOpen; varying float vAway; varying float vDist;
  #ifdef SHOP
  attribute float aOpen;
  #else
  const float aOpen = 1.0; // street plates are never closed
  #endif
  void main() { vAt = aAt; vOut = aOut; vOpen = aOpen; vAway = distance(cameraPosition, position); vec4 mv = modelViewMatrix * vec4(position, 1.0); vDist = -mv.z; gl_Position = projectionMatrix * mv; }`,oo=(o,f)=>`
  uniform sampler2D uSheet; uniform vec3 uSun, uBeam, uShade, uHorizon; uniform float uNight, uStorm, uFar; varying vec2 vAt; varying vec3 vOut; varying float vOpen; varying float vAway; varying float vDist;
  void main() {
    // Far signs thin out dot by dot, so the skyline stays clean.
    if (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) < smoothstep(${(o*.72).toFixed(1)}, ${(o-3).toFixed(1)}, vAway)) discard;
    vec4 ink = texture2D(uSheet, vAt);
    vec3 c = ink.rgb;
    float glow = ${f.toFixed(2)};
    #ifdef STREET_NAMES
      if (vAt.x < 0.0) { c = vec3(0.58, 0.61, 0.62); glow = 0.0; }
      else if (ink.a < 0.45) discard;
    #endif
    vec3 lit = c * (uShade * 0.74 + uBeam * 0.36 * max(dot(vOut, uSun), 0.0) * (1.0 - uStorm * 0.75));
    // After dark a sign is bright while its shop is open, dark while it is closed, and in between when nobody knows.
    lit = mix(lit, c * mix(0.2, 1.12, vOpen) + 0.03 * vOpen, uNight * glow);
    gl_FragColor = vec4(mix(lit, uHorizon, smoothstep(uFar * 0.32, uFar * 1.25, vDist)), 1.0);
  }`,ao=`
  attribute vec2 aAt; attribute float aOpen; attribute vec3 aGlow; varying vec2 vAt; varying float vOpen; varying vec3 vGlow; varying float vAway; varying float vDist;
  void main() { vAt = aAt; vOpen = aOpen; vGlow = aGlow; vAway = distance(cameraPosition, position); vec4 mv = modelViewMatrix * vec4(position, 1.0); vDist = -mv.z; gl_Position = projectionMatrix * mv; }`,ro=`
  uniform vec3 uHorizon; uniform float uNight, uFar; varying vec2 vAt; varying float vOpen; varying vec3 vGlow; varying float vAway; varying float vDist;
  void main() {
    if (abs(vOpen - 0.5) < 0.25 || uNight < 0.02) discard;
    float seen = uNight * (1.0 - smoothstep(${(ce*.72).toFixed(1)}, ${(ce-3).toFixed(1)}, vAway)), x = vAt.x / 1.5, w = fwidth(x);
    // On the pavement, how far out from the wall is written as 2 to 3.
    if (vAt.y > 1.5) {
      float side = 1.0 - vAt.x * vAt.x, far = 3.0 - vAt.y;
      if (vOpen < 0.75) discard;
      gl_FragColor = vec4(vGlow, seen * side * side * far * far * 0.6); return;
    }
    // Meters along the window and up it: posts every meter and a half, a frame around it, and ceiling lights above a darker floor.
    float post = smoothstep(0.03 + w, 0.03, abs(fract(x + 0.5) - 0.5)), up = vAt.y;
    vec3 inside = mix(vec3(0.62, 0.40, 0.20), vec3(1.0, 0.80, 0.52), smoothstep(0.0, 1.0, up)) * (0.85 + 0.15 * sin(floor(x) * 5.1));
    vec3 c = mix(vec3(0.035, 0.04, 0.05), inside, vOpen) * (1.0 - 0.75 * post) * (1.0 - 0.6 * step(up, 0.05));
    gl_FragColor = vec4(mix(c, uHorizon, smoothstep(uFar * 0.32, uFar * 1.25, vDist)), seen * 0.94);
  }`;function xo(o,f,i,d,s,c,t,r,h=()=>null){let n=t?48:96,a=n/fe,l=new Map,x=new Map,w=new Map,_=(u,S)=>`${Math.floor(u/ge)},${Math.floor(S/ge)}`,g=(u,S,P)=>{let W=u.get(S);W?W.push(P):u.set(S,[P])},e=u=>g(l,_(...s(u.at)),u);for(let u of d.shops)Ct(u)&&e(u);let p=0,v=Array(n).fill(null),E=new Map,T=new Ge(new Uint8Array(fe*ke*a*de*4),fe*ke,a*de),b=Object.assign(document.createElement("canvas"),{width:ke,height:de}),M=b.getContext("2d"),N=new gt(b);Object.assign(T,{minFilter:ut,magFilter:$e,generateMipmaps:!0,anisotropy:8,needsUpdate:!0}),N.flipY=!1;let U=30,y=new Float32Array(n*U*3),F=new Float32Array(n*U*2),Y=new Float32Array(n*U*3),G=new Float32Array(n*U),V=new qe;for(let[u,S,P]of[["position",y,3],["aAt",F,2],["aOut",Y,3],["aOpen",G,1]])V.setAttribute(u,new Ke(S,P).setUsage(Fe));let L=new Ne(V,new Le({defines:{SHOP:1},vertexShader:to,fragmentShader:oo(ce,.85),uniforms:{...c,uSheet:{value:T}},side:Ue}));L.frustumCulled=!1,L.renderOrder=12,o.add(L);let m=new Float32Array(n*36),k=new Float32Array(n*24),z=new Float32Array(n*12),H=new Float32Array(n*36),q=new qe;for(let[u,S,P]of[["position",m,3],["aAt",k,2],["aOpen",z,1],["aGlow",H,3]])q.setAttribute(u,new Ke(S,P).setUsage(Fe));let C=new Ne(q,new Le({vertexShader:ao,fragmentShader:ro,uniforms:c,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,side:Ue}));C.frustumCulled=!1,C.renderOrder=13,o.add(C);let X=u=>{let S=E.get(u);return S===void 0&&E.set(u,S=wt(u.hours)),S},K=Qe(d.timeZone),ze=performance.now(),Pe=u=>{let S=v[u]&&X(v[u].shop),P=S?Number(Mt(S,K).open):.5;return G[u*U]===P&&z[u*12]===P?!1:(G.fill(P,u*U,(u+1)*U),z.fill(P,u*12,(u+1)*12),he.light(u),!0)},We=(u,S)=>{let P=v[u];if(m.fill(0,u*36,u*36+18),S&&P){let{x:W,y:Z,z:$,nx:A,nz:I,wide:B}=P,J=f.ground(W+A,$+I)+.35,oe=Math.max(J+.5,Z-_e/2-.12),me=B/2-.1;Lt.forEach(([ae,R],O)=>{m.set([W+I*ae*me+A*.05,R?oe:J,$-A*ae*me+I*.05],(u*12+O)*3),k.set([(ae+1)*me,R],(u*12+O)*2)})}q.attributes.position.needsUpdate=!0,q.attributes.aAt.needsUpdate=!0},he=Pt(o,f,i,c,t,v,x,Nt,r,u=>G[u*U],(u,S)=>We(u,!S)),Se=1/0,Re=0,xe=[],Ae=[],De=!1,ct,Xe=new Set,Ze=null,ft=u=>{for(let[P,W]of w){let Z=W.filter($=>{if(u($))return!0;e($.shop);let A=Wt($.x,$.z),I=x.get(A).filter(B=>B!==$);return I.length?x.set(A,I):x.delete(A),he.changed($),!1});Z.length?w.set(P,Z):w.delete(P)}let S=!1;for(let[P,W]of v.entries())W&&!u(W)&&(v[P]=null,he.clear(P),y.fill(0,P*U*3,(P+1)*U*3),m.fill(0,P*36,(P+1)*36),S=!0);return S},ht=u=>u.wide/_e*de,Dt=(u,S,P)=>{let{shop:W}=S,Z=ht(S),$=Z-40,A=oe=>M.font=`600 ${oe}px "Avenir Next", Avenir, "Segoe UI", system-ui, sans-serif`,I=oe=>M.measureText(oe).width;M.fillStyle=Nt(W.kind),M.fillRect(0,0,ke,de),M.strokeStyle="rgba(255,255,255,.3)",M.lineWidth=3,M.strokeRect(6,6,Z-12,de-12);let B=52,J=W.name;for(;B>28&&(A(B),I(J)>$);)B-=2;for(A(B);J.length>3&&I(J)>$;)J=`${J.replace(/…$/,"").slice(0,-1).trimEnd()}\u2026`;M.fillStyle="#fffaf0",M.textAlign="center",M.textBaseline="middle",M.fillText(J,Z/2,de/2+3),N.needsUpdate=!0,u.initTexture(T),u.copyTextureToTexture(N,T,null,new pt(P%fe*ke,Math.floor(P/fe)*de))},jt=(u,S)=>{let{shop:P,x:W,y:Z,z:$,nx:A,nz:I,wide:B}=u,J=S%fe/fe,oe=Math.floor(S/fe)/a,me=J+ht(u)/(fe*ke),ae=oe+1/a,R=I,O=-A,ne=_e/2,ue=[J+2/(fe*ke),oe+2/(a*de)],j=(Q,re,pe)=>[W+R*Q*(B/2)+A*pe,Z+re*ne,$+O*Q*(B/2)+I*pe],ee=[[[-1,-1],[1,-1],[0,-1,0]],[[-1,1],[1,1],[0,1,0]],[[-1,-1],[-1,1],[-R,0,-O]],[[1,-1],[1,1],[R,0,O]]];[[[j(-1,-1,.14),j(1,-1,.14),j(1,1,.14),j(-1,1,.14)],[[J,ae],[me,ae],[me,oe],[J,oe]],[A,0,I]],...ee.map(([Q,re,pe])=>[[j(Q[0],Q[1],0),j(re[0],re[1],0),j(re[0],re[1],.14),j(Q[0],Q[1],.14)],[ue,ue,ue,ue],pe])].forEach(([Q,re,pe],He)=>[0,1,2,0,2,3].forEach((Oe,je)=>{let Ye=S*U+He*6+je;y.set(Q[Oe],Ye*3),F.set(re[Oe],Ye*2),Y.set(pe,Ye*3)})),We(S,!1),Lt.forEach(([Q,re],pe)=>{let He=S*12+6+pe,Oe=W+R*Q*ot+A*re*at,je=$+O*Q*ot+I*re*at;m.set([Oe,f.ground(Oe+A*.3,je+I*.3)+.1,je],He*3),k.set([Q,2+re],He*2),H.set(tt[et(P.kind)],He*3)})};return{lights(){return v.flatMap((u,S)=>u&&G[S*U]===1?[{x:u.x+u.nx*.1,y:f.ground(u.x+u.nx,u.z+u.nz)+1.8,z:u.z+u.nz*.1,width:Math.min(4,u.wide/2),color:new se().setRGB(...tt[et(u.shop.kind)]),counts:lt}]:[])},follow(u,S,P,W){let Z=!1,$=!1,A=!1;if(W&&W!==ct){ct=W;let R=new Set(W);Z=R.size!==Xe.size||W.some(O=>!Xe.has(O)),Z&&(Xe=R,$=ft(O=>R.has(O.wall)))}let I=h();I!==Ze&&(Ze=I,A=!0,ft(R=>!I?.has(R.shop.id))&&($=!0));let B=Math.hypot(S-Se,P-Re)>6;if(B||Z){Se=S,Re=P;let R=Math.ceil((ce+30)/ge),O=Math.floor(S/ge),ne=Math.floor(P/ge),ue=[];for(let j=-R;j<=R;j++)for(let ee=-R;ee<=R;ee++)l.has(`${O+j},${ne+ee}`)&&ue.push([Math.hypot(j,ee),`${O+j},${ne+ee}`]);for(let[,j]of ue.sort((ee,Ee)=>ee[0]-Ee[0]))Ae.push(...l.get(j)),l.delete(j)}let J=performance.now()+2.5;for(;Ae.length&&performance.now()<J;){let R=Ae.shift();if(Ze?.has(R.id))continue;let O=eo(f,i,R,s(R.at),x,r);O?(g(w,_(O.x,O.z),O),he.changed(O),De=!0):W&&e(R)}if(B||Z||A||De&&!Ae.length||De&&!xe.length){De=!1;let R=[],O=Math.ceil(ce/ge),ne=Math.floor(S/ge),ue=Math.floor(P/ge);for(let j=-O;j<=O;j++)for(let ee=-O;ee<=O;ee++)for(let Ee of w.get(`${ne+j},${ue+ee}`)??[]){let Q=Math.hypot(Ee.x-S,Ee.z-P);Q<ce+6&&R.push([Q,Ee])}xe=R.sort((j,ee)=>j[0]-ee[0]).slice(0,n).map(([,j])=>j)}let oe=new Set(xe),me=new Set(v),ae=0;for(let R of xe){if(me.has(R))continue;let O=v.findIndex(ne=>!ne||!oe.has(ne));if(O<0||ae>=3)break;v[O]=R,ae++,he.replace(O),Dt(u,R,O),jt(R,O),Pe(O)}if(performance.now()-ze>5e3){ze=performance.now();let R=Qe(d.timeZone);(R[1]!==K[1]||R[0]!==K[0])&&(K=R,v.forEach((O,ne)=>{Pe(ne)&&ae++}))}if((ae||$)&&p++,ae||$)for(let R of[...Object.values(V.attributes),...Object.values(q.attributes)])R.needsUpdate=!0;he.follow(u,!Ae.length)},under({origin:u,direction:S},P){let W=null,Z=ce;for(let A of v){if(!A)continue;let I=S.x*A.nx+S.z*A.nz,B=((A.x+A.nx*.14-u.x)*A.nx+(A.z+A.nz*.14-u.z)*A.nz)/I;I>-.02||B<0||B>Z||Math.abs(u.y+S.y*B-A.y)>_e/2+.2+B*.006||Math.abs((u.x+S.x*B-A.x)*A.nz-(u.z+S.z*B-A.z)*A.nx)>A.wide/2+.1||(W=A,Z=B)}if(!W||P(Z-.5))return null;let{shop:$}=W;return kt($,d.timeZone,X($))},revision:()=>p,up:()=>v.filter(u=>!!u),count:()=>v.filter(Boolean).length,dispose(){he.dispose(),L.removeFromParent(),C.removeFromParent(),V.dispose(),q.dispose(),C.material.dispose(),L.material.dispose(),T.dispose(),N.dispose()}}}export{st as a,Gt as b,so as c,At as d,lo as e,co as f,fo as g,ho as h,go as i,to as j,oo as k,xo as l};
