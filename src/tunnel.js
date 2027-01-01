import { openingGLSL } from './passage-layout.js';
import * as T from 'three';
import { L, TAU, V, track, Shape, R, shared, shader, vertex, water } from './world.js';
const steel = 0x8ba9bc,
  trim = 0x496476,
  body = 0x294054,
  edge = 0xbbccdc,
  black = 0x142335;
const glassPoint = (s, a, r = R) => track(s, r * Math.cos(a), 0.66 + r * Math.sin(a));
export function makeTunnel(scene) {
  let metal = shader(
    shared,
    vertex,
    water +
      `
 void main(){
   ${openingGLSL}
   float d=distance(pos,cameraPosition);
   vec3 dir=normalize(pos-cameraPosition);
   vec3 n=faceforward(normalize(nrm),dir,normalize(nrm));
   float f=1.+dot(n,dir);
   vec3 spec=reflect(dir,n);
   float l=spec.y;
   float side=.5+.5*abs(sin(pos.x*.9+pos.z*1.2));
   float shine=.45*pow(1.-abs(l-.28)*.56,18.)+1.65*pow(sat(1.-abs(l-.78)),15.)+.6*pow(sat(1.-abs(l+.47)),34.);
   vec3 c=tint*mix(vec3(.065,.116,.17),vec3(.52,.82,1.),smoothstep(.07,.8,l));
   c+=tint*shine*vec3(.63,.86,1.)*(.5+.46*side);
   c+=tint*(.12+.53*pow(f,4.))*vec3(.5,.78,.94);
   c+=tint*vec3(.66,.86,1.)*caustic(pos)*.35;
   c+=tint*vec3(.36,.24,.16)*pow(sat(1.-abs(l+.21)),18.);
   if(id>1.5)c=tint;
   c=mix(c,hue(vec3(.045,.31,.48)),smoothstep(4.,38.,d)*.86);
   gl_FragColor=vec4(exhibitLight(c),1.);
 }`,
  );
  let floor = shader(
    shared,
    vertex,
    water +
      `
 uniform sampler2D tiles;
 void main(){
   float d=distance(pos,cameraPosition);
   float x=abs(st.x);
   vec2 uv=st*vec2(1./.88,1./1.2);
   vec2 g=abs(fract(uv+vec2(.5,0.))-.5);
   vec2 aa=fwidth(uv)*.55;
   vec2 seams=1.-smoothstep(vec2(.002)-aa,vec2(.004)+aa,g);
   float seam=max(seams.x,seams.y);
   float detail=texture2D(tiles,st*.24).r;
   vec3 col=vec3(.068,.144,.218)*(.61+.9*detail);
   float a=caustic(pos)*.73;
   float shadow=smoothstep(.0,.65,abs(fract((st.y-5.45)/6.+.5)-.5)*6.);
   col+=vec3(.175,.36,.47)*(.17+a)*(.18+.82*shadow);
   col+=vec3(.03,.14,.18)*smoothstep(5.,22.,d);
   col*=1.-.53*seam;
   col+=vec3(.14,.29,.31)*exp(-abs(x-2.13)*6.5)*gl_FragCoord.w*1.4*detail;
   col+=vec3(.056,.14,.175)*pow(sat(1.-x*.48),.65)*smoothstep(3.,6.,d)*detail;
   float glimmer=.86+detail*.5;
   float side=sat(1.-(2.72-x)*.95);
   col*=1.-side*.65;
   col+=glimmer*vec3(1.,.68,.4)*(.98*pow(side,6.)+.115*side);
   col+=vec3(.23,.41,.47)*pow(sat(1.-abs(2.1-x)*2.),4.)*glimmer*.25;
   col=mix(col,vec3(.015,.118,.17),smoothstep(2.54,2.58,x)*.7);
   col=mix(col,vec3(.07,.35,.49),smoothstep(9.,36.,d)*.8);
   gl_FragColor=vec4(exhibitLight(hue(col)),1.);
 }`,
  );
  let glass = shader(
    shared,
    vertex,
    water +
      `
 void main(){
   ${openingGLSL}
   vec3 dir=normalize(pos-cameraPosition);
   float f=1.-abs(dot(dir,normalize(nrm)));
   float d=length(pos-cameraPosition);
   vec3 r=reflect(dir,normalize(nrm));
   
   float distFromArch=abs(fract((st.x-5.45)/6.+.5)-.5)*6.;
   float shine=.24*pow(sat(1.-abs(r.y+.75)*3.5),24.)*f;
   vec3 col=vec3(.36,.79,.9);
   float line=pow(sat(1.-abs(r.y+.55)*5.),21.)*.052+pow(sat(1.-abs(r.y+.565)*25.),12.)*.037;
   float strip=abs(r.y+.33+.14*dir.y);
   line+=.054*exp(-strip*91.)+.055*exp(-strip*18.);
   float ring=abs(fract((st.x-2.45)/6.+.5)-.5)*6.;
   float opacity=.01+.086*pow(f,4.)+.24*exp(-22.*distFromArch)+shine*.6+line+.095*exp(-ring*86.);
   gl_FragColor=vec4(exhibitLight(col),opacity);
 }`,
    { transparent: true, depthWrite: false, side: T.FrontSide },
  );
  let blocks = [];
  for (let s = 0; s < L; s += 6) {
    let m = new Shape(),
      g = new Shape(),
      f = new Shape();
    f.grid(1, 24, (u, v) => {
      let x = (u - 0.5) * 5.92;
      f.point(track(s + v * 6, x, 0), 0xffffff, x, s + v * 6);
    });
    const floorMesh = f.mesh(floor, scene);
    floorMesh.renderOrder = -5;
    g.grid(60, 12, (u, v) =>
      g.point(glassPoint(s + v * 6, u * (Math.PI + 0.3) - 0.15), 0xffffff, s + v * 6, u),
    );
    let screen = g.mesh(glass, scene);
    screen.renderOrder = 3;
    function strip(x, y, x1, y1, c, k = 0) {
      m.grid(1, 12, (u, v) => m.point(track(s + v * 6, u ? x1 : x, u ? y1 : y), c, u, v, k));
    }
    for (let side of [-1, 1]) {
      const beam = (a, b, h, t, c) => {
        strip(a * side, h, b * side, h, c);
        strip(a * side, h, a * side, t, c);
        strip(a * side, t, b * side, t, c);
        strip(b * side, t, b * side, h, c);
      };
      beam(2.72, 3.23, -0.44, 0.31, body);
      beam(2.68, 3.22, 0.275, 0.375, trim);
      beam(2.71, 3.23, 0.357, 0.386, edge);
      beam(3.12, 3.23, 0.38, 0.68, trim);
      strip(2.717 * side, 0.145, 2.717 * side, 0.192, 0xffe0ad, 2);
      strip(2.717 * side, 0.192, 2.717 * side, 0.233, 0x917357, 2);
      strip(2.717 * side, 0.118, 2.717 * side, 0.145, 0x866753, 2);
      strip(2.593 * side, 0.004, 2.635 * side, 0.004, edge);
      strip(2.628 * side, 0.005, 2.639 * side, 0.005, 0xbdefff, 2);
      const path = (x, y) => Array.from({ length: 13 }, (_, i) => track(s + i * 0.5, x * side, y));
      m.tube(path(2.57, 1.04), 0.049, edge, 14);
      m.tube(path(2.58, 0.52), 0.017, steel, 6);
      for (let i = 0; i < 3; i++) {
        let h = s + i * 2 + 1.45;
        const at = (x, y) => track(h, x * side, y);
        m.tube(
          [at(2.816, 0.375), at(2.81, 0.49), at(2.692, 0.877), at(2.62, 0.971), at(2.57, 1.04)],
          [0.054, 0.052, 0.043, 0.04, 0.035],
          steel,
          8,
        );
        m.tube([at(2.81, 0.375), at(2.81, 0.408)], [0.091, 0.063], edge, 10);
        m.tube([at(2.81, 0.52), at(2.58, 0.52)], 0.017, steel, 6);
      }
    }
    function rib(ds, r, ds2, r2, c, k = 0) {
      m.grid(72, 1, (u, v) =>
        m.point(glassPoint(s + 5.45 + (v ? ds2 : ds), u * (Math.PI + 0.21) - 0.105, v ? r2 : r), c, u, v, k),
      );
    }
    rib(-0.12, R + 0.12, -0.12, R - 0.08, trim);
    rib(-0.12, R - 0.08, -0.094, R - 0.12, edge);
    rib(-0.094, R - 0.12, 0.094, R - 0.12, body);
    rib(0.094, R - 0.12, 0.12, R - 0.08, edge);
    rib(0.12, R - 0.08, 0.12, R + 0.12, trim);
    rib(-0.122, R - 0.047, -0.122, R - 0.026, 0x7ac2cf, 2);
    rib(0.122, R - 0.047, 0.122, R - 0.026, 0x7ac2cf, 2);
    for (let a of [-1, 1]) rib(0.052 * a, R - 0.122, 0.067 * a, R - 0.122, steel);
    const metalMesh = m.mesh(metal, scene);
    metalMesh.renderOrder = -4;
    blocks.push({ s: s + 3, screen, metalMesh, floorMesh });
  }
  return (s) => {
    for (let b of blocks) {
      let d = Math.abs(((b.s - s + L * 1.5) % L) - L / 2);
      b.metalMesh.visible = b.floorMesh.visible = d < 32;
      b.screen.visible = d < 21;
    }
  };
}
