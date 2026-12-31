import { Color, LinearFilter, TextureLoader, Vector4, type Material, type Texture } from 'three';
import { BALL_R, ROOM } from '../physics/dimensions.ts';

/** What a surface is, for the light that comes to it: the three that stand still have theirs worked out by tools/light.py. */
export type Spot = 'wall' | 'floor' | 'board' | 'thing' | 'ball';

/** Off until the light of every place is set for it. Then nothing of it is worked out, or loaded.
 * To switch it on: put tools/light in public, and set this to true. */
const ON = false;

const picture = (name: string): { value: Texture | null } => {
  if (!ON || typeof document === 'undefined') return { value: null };
  const t = new TextureLoader().load(`./light/${name}.png`);
  t.generateMipmaps = false; t.minFilter = LinearFilter;
  return { value: t };
};
/** The light that the court, the wall and the board throw back, in the player's own colours. */
export const BOUNCE = {
  uCourtLit: { value: new Color() }, uWallLit: { value: new Color() }, uBoardLit: { value: new Color() },
  /** Where the ball is, and its radius. */
  uBallAt: { value: new Vector4(0, -9, 0, BALL_R) }, uGroundAt: { value: ROOM.floor },
  /** 0: as if there were nothing around. */
  uBounce: { value: 1 },
};
const MAPS = { wall: picture('wall'), floor: picture('floor'), board: picture('board') };

const LIT = /* glsl */ `
varying vec3 vSpot; uniform vec3 uCourtLit, uWallLit, uBoardLit; uniform vec4 uBallAt; uniform float uGroundAt, uBounce;
#ifdef SPOT_MAP
uniform sampler2D uLight;
vec3 lightAt(vec2 p) { vec3 l = texture2D(uLight, p).rgb; return l * l; }
#endif
`;
/** `open` is the share of the room that is seen, `back` what the rest throws back. */
const WHERE: Record<Spot, string> = {
  wall: `vec2 p = (vSpot.xy + vec2(1.2, 2.4)) / vec2(2.4, 4.6); float low = (vSpot.y - uGroundAt - 2.178 + 2.4) / 4.6;
    open = lightAt(p).r; back = uCourtLit * lightAt(vec2(p.x, low)).g;`,
  floor: 'vec3 l = lightAt(vec2(vSpot.x / 2.7 + 0.5, -vSpot.z / 2.12)); open = l.r; back = uWallLit * l.g + uBoardLit * l.b;',
  board: 'vec3 l = lightAt((vSpot.xy + vec2(0.8, 0.2)) / vec2(1.6, 1.3)); open = l.r; back = uCourtLit * l.g;',
  thing: '',
  ball: '',
};
const FREE = `float h = max(0.0, vSpot.y - uGroundAt), d = max(0.0, vSpot.z + 2.12);
    float under = (0.5 - 0.5 * n.y) / (1.0 + h * h * 0.9), behind = (0.5 - 0.5 * n.z) / (1.0 + d * d * 0.7);
    open = 1.0 - min(0.9, under + behind); back = uCourtLit * under + uWallLit * behind;`;

/** Light from all around becomes the light that really gets there. After the material's own changes to the shader. */
export function lit<T extends Material>(m: T, spot: Spot): T {
  if (!ON) return m;
  const own = m.onBeforeCompile, key = m.customProgramCacheKey(), map = spot === 'thing' || spot === 'ball' ? null : MAPS[spot];
  m.onBeforeCompile = (s, renderer) => {
    own.call(m, s, renderer);
    Object.assign(s.uniforms, BOUNCE, map ? { uLight: map } : {});
    s.vertexShader = `varying vec3 vSpot;\n${s.vertexShader}`.replace('#include <project_vertex>', `#include <project_vertex>
      { vec4 spot = vec4(transformed, 1.0);
      #ifdef USE_INSTANCING
        spot = instanceMatrix * spot;
      #endif
      vSpot = (modelMatrix * spot).xyz; }`);
    s.fragmentShader = `${map ? '#define SPOT_MAP\n' : ''}${LIT}${s.fragmentShader}`.replace('#include <lights_fragment_end>', `{
      float open = 1.0; vec3 back = vec3(0.0), n = inverseTransformDirection(normal, viewMatrix);
      ${WHERE[spot] || FREE}
      ${spot === 'ball' ? '' : `// The ball keeps light away from what it is near.
      vec3 to = uBallAt.xyz - vSpot; float far = max(uBallAt.w, length(to));
      open *= 1.0 - 0.85 * max(0.0, dot(n, to / far)) * uBallAt.w * uBallAt.w / (far * far);`}
      open = mix(1.0, open, uBounce); back *= uBounce;
      irradiance = irradiance * open + back;
    }
    #include <lights_fragment_end>`);
  };
  m.customProgramCacheKey = () => `lit ${spot} ${key}`;
  return m;
}
