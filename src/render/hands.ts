import { BufferAttribute, BufferGeometry, DoubleSide, Group, Mesh, MeshLambertMaterial } from 'three';

/** Two hands in knitted gloves that hold the case from both sides. */
export function hands(): { group: Group; loaded: Promise<void> } {
  const group = new Group(), wool = new MeshLambertMaterial();
  wool.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aRest; attribute float aFinger; varying vec3 vRest, vTurn; varying float vFinger, vTip;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvRest = aRest; vFinger = aFinger; vTip = aFinger < 1.5 ? 0.012 : aFinger < 2.5 ? 0.092 : aFinger < 3.5 ? 0.100 : aFinger < 4.5 ? 0.087 : 0.063; vTurn = normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vRest, vTurn; varying float vFinger, vTip;').replace('#include <map_fragment>', `
      // Rows of stitches, each like a V. Along the hand, and round it.
      vec2 k = vec2(mix(vRest.z, vRest.x, smoothstep(0.55, 0.8, abs(vTurn.y))) * 170.0, vRest.y * 150.0);
      float c = abs(fract(k.x) - 0.5) * 2.0, row = fract(k.y + c * 0.75), stitch = smoothstep(0.0, 0.35, row) * smoothstep(1.0, 0.6, row) * smoothstep(0.02, 0.35, c) * smoothstep(1.0, 0.75, c);
      float at = -vRest.y; vec3 red = vec3(0.80, 0.05, 0.10), cream = vec3(0.92, 0.80, 0.62);
      // Striped over the back of the hand, and a ring round every finger.
      float band = smoothstep(-0.12, 0.12, sin(at * 330.0) - 0.1);
      vec3 yarn = mix(red, cream, band * step(-0.02, at) * step(at, 0.032));
yarn = mix(yarn, cream, smoothstep(0.0, 0.0012, at - vTip) * smoothstep(0.0062, 0.005, at - vTip) * step(1.5, vFinger));
      diffuseColor.rgb = yarn * (0.42 + 0.75 * stitch);`);
  };
  wool.side = DoubleSide;
  const loaded = fetch('./places/hands.json').then((r) => r.json()).then((d: { p: number[]; n: number[]; r: number[]; f: number[]; i: number[] }) => {
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(new Float32Array(d.p), 3)); g.setAttribute('normal', new BufferAttribute(new Float32Array(d.n), 3));
    g.setAttribute('aRest', new BufferAttribute(new Float32Array(d.r), 3)); g.setAttribute('aFinger', new BufferAttribute(new Float32Array(d.f), 1)); g.setIndex(d.i);
    for (const s of [1, -1]) { const m = new Mesh(g, wool); m.scale.x = s; m.renderOrder = -2; group.add(m); }
  });
  return { group, loaded };
}
