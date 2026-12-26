import{wallReach as f}from"./light-grid.mjs";const t={on:{value:1},ground:{value:0},mirrorSky:{value:1},day:{value:0},daySky:{value:null},dayGrid:{value:null},dayWalls:{value:null},dayFrom:{value:null},daySize:{value:null},dayKeep:{value:0},dayIndoors:{value:0},exposure:{value:1},wind:{value:{x:0,y:0}},lamps:{value:null},lampLevels:{value:[]},lampFrom:{value:null}},c=12,h=`// Level faces sit a hair further back than they are (0.03% of their distance). Where a slab and the
  // walls above and below it are flush, the lit top of the lower one otherwise shows as a broken hairline.
  // The same share everywhere, so level faces keep their order among themselves and a face stays flat:
  // worked out corner by corner, a site hundreds of metres wide sank under the ground and flashed.
  if (abs(dot(normalize(transformedNormal), (viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz)) > 0.95) {
    if (projectionMatrix[2][3] < -0.5) gl_Position.z -= 0.0003 * projectionMatrix[3][2];
    else gl_Position.z -= 0.002 * projectionMatrix[2][2];
  }`,m=`
  #ifdef BUILT_PLANT
    if (uWind.x > 0.0) {
      mat4 standing = modelMatrix;
      #ifdef USE_INSTANCING
        standing = modelMatrix * instanceMatrix;
      #endif
      vec3 foot = (standing * vec4(transformed, 1.0)).xyz;
      float high = max(rise, 0.0), slow = uWind.y * 1.1 + foot.x * 0.11 + foot.z * 0.07;
      // Gusts come and go across the site.
      float gust = 0.55 + 0.3 * sin(uWind.y * 0.43 + foot.x * 0.045) + 0.15 * sin(uWind.y * 1.27 + foot.z * 0.08);
      float bend = uWind.x * gust * 0.0016 * high * min(high, 12.0) * (1.0 + 0.35 * sin(slow));
      float flutter = uWind.x * gust * min(high, 1.0) * 0.022;
      vec3 push = vec3(bend + flutter * sin(uWind.y * 5.3 + foot.y * 2.1 + foot.z * 3.7), flutter * 0.6 * sin(uWind.y * 6.1 + foot.x * 4.3),
        bend * 0.35 * sin(slow * 0.7) + flutter * cos(uWind.y * 4.7 + foot.x * 3.1 + foot.y * 1.7));
      transformed += (vec4(push, 0.0) * standing).xyz / max(dot(standing[1].xyz, standing[1].xyz), 1e-4);
    }
  #endif`,v=`varying vec3 vBuilt;
#ifdef BUILT_PLANT
uniform vec2 uWind; attribute float rise;
#endif
void main() {`,p=`#include <project_vertex>
  vec4 builtAt = vec4(transformed, 1.0);
  #ifdef USE_BATCHING
    builtAt = batchingMatrix * builtAt;
  #endif
  #ifdef USE_INSTANCING
    builtAt = instanceMatrix * builtAt;
  #endif
  vBuilt = (modelMatrix * builtAt).xyz;
${h}`,g=`uniform float uBuiltOn; uniform float uBuiltGround; uniform float uBuiltSky;
uniform float uDay; uniform float uDayKeep; uniform float uDayIndoors; uniform float uExposure; uniform vec3 uDaySky; uniform vec4 uDayFrom; uniform vec3 uDaySize;
uniform highp sampler3D uDayGrid; uniform highp sampler3D uDayWalls;
uniform highp sampler2DArray uLamps; uniform vec2 uLampLevels[${c}]; uniform vec4 uLampFrom;
varying vec3 vBuilt;
// The nearest lamp of this storey: a pool of light under it, a scallop on the wall beside it.
float lampAt(vec3 at, vec3 face, vec3 n) {
  vec3 p = at + face * 0.22;
  for (int i = 0; i < ${c}; i++) {
    if (float(i) >= uLampFrom.w) break;
    vec2 s = uLampLevels[i];
    if (p.y < s.x - 0.1 || p.y > s.y + 0.05) continue;
    ivec2 q = ivec2(floor((p.xz - uLampFrom.xy) / uLampFrom.z));
    if (any(lessThan(q, ivec2(0))) || any(greaterThanEqual(q, textureSize(uLamps, 0).xy))) continue;
    vec4 l = texelFetch(uLamps, ivec3(q, i), 0);
    if (l.a <= 0.0) continue;
    vec3 to = vec3(l.x, s.y - 0.1, l.y) - at;
    float far = max(length(to), 0.25), high = max(s.y - s.x, 2.0) * 0.8;
    vec3 along = to / far;
    float beam = smoothstep(0.05, 0.85, along.y);
    return l.z * max(dot(n, along), 0.0) * beam * min(high * high / (far * far), 5.0);
  }
  return 0.0;
}
// light-grid.mts, forCard() and onSide(): the light on a surface facing n, from the six sides of a point.
float dayFacing(ivec3 q, vec3 n) {
  vec4 a = texelFetch(uDayGrid, q, 0);
  vec4 b = texelFetch(uDayGrid, q + ivec3(0, 0, int(uDaySize.z)), 0);
  // The six sides stand square to the nearest wall, whichever way it runs.
  float c = cos(b.w), s = sin(b.w);
  n = vec3(n.x * c + n.z * s, n.y, n.z * c - n.x * s);
  // What two opposite sides get differs by exactly n \xB7 way, whatever the light; only their sum is estimated.
  // Weighing the six sides alone let light from behind a slanting wall show on its face.
  vec3 both = vec3(a.x + a.y, a.z + a.w, b.x + b.y), way = vec3(a.x - a.y, a.z - a.w, b.x - b.y);
  return max(0.0, 0.5 * (dot(n * n, both) + dot(n, way)));
}
float dayMean(ivec3 q) { return max(texelFetch(uDayGrid, q + ivec3(0, 0, int(uDaySize.z)), 0).z, 0.0); }
// Eight points as bits, 1 for x, 2 for y, 4 for z: the same bits seen from the neighbour along one axis.
int overX(int m) { return ((m << 1) & 0xAA) | ((m >> 1) & 0x55); }
int overY(int m) { return ((m << 2) & 0xCC) | ((m >> 2) & 0x33); }
int overZ(int m) { return ((m << 4) & 0xF0) | ((m >> 4) & 0x0F); }
// Points with a way to the surface that is open leg by leg, in one order of the axes or another. Each axis
// open by itself is not enough: a point beside a roof's edge sees across the roof and down the wall, and
// yet nothing of the room in that corner.
int openWay(ivec3 c) {
  int xy = overX(c.y), xz = overX(c.z), yx = overY(c.x), yz = overY(c.z), zx = overZ(c.x), zy = overZ(c.y);
  int all = c.x & c.y & c.z;
  return all & ((xy & overY(xz)) | (xz & overZ(xy)) | (yx & overX(yz)) | (yz & overZ(yx)) | (zx & overX(zy)) | (zy & overY(zx)));
}
// Light at a point of a room, from the eight grid points round it. One behind the surface, or with a
// wall between, does not count: daylight outside would otherwise glow through the skirting.
// \`face\` is the wall's own direction, \`n\` with its grain.
float dayAt(vec3 at, vec3 face, vec3 n) {
  vec3 top = uDaySize - 1.0;
  // First half a step into the room, where the points round about change least along a wall. Where those are
  // hidden, close to the surface, then a whole step in, then the points in narrow gaps (behind a bed, under a
  // table), which know their own little light. One way fades into the next: a switch would show as an edge.
  float gap = 0.0, found = 0.0, left = 1.0;
  for (int pass = 0; pass < 4; pass++) {
    float into = pass == 0 ? 0.5 : pass == 2 ? 1.0 : 0.05 / uDayFrom.w;
    vec3 g = (at - uDayFrom.xyz) / uDayFrom.w + face * into, i = floor(g);
    float sum = 0.0, weights = 0.0, most = 0.0, w[8], lit[8];
    ivec3 link = ivec3(0), sees = ivec3(0);
    int home = 0;
    for (int k = 0; k < 8; k++) {
      vec3 side = vec3(float(k & 1), float((k >> 1) & 1), float((k >> 2) & 1)), p = i + side;
      ivec3 q = ivec3(clamp(p, vec3(0.0), top));
      vec3 away = g - p, near = max(1.0 - abs(away), 0.02);
      vec4 room = texelFetch(uDayWalls, q, 0);
      vec3 packed = floor(room.rgb * 255.0 + 0.5), ahead = floor(packed / 16.0), behind = packed - ahead * 16.0;
      vec3 spare = mix(behind, ahead, step(0.0, away)) * ${f.toFixed(2)} / 15.0 + 0.13 - abs(away);
      // A point fades out before a wall hides it, so that no edge shows on the surface.
      vec3 clear = step(0.0, spare), fade = clamp(spare / 0.25, 0.0, 1.0);
      w[k] = near.x * near.y * near.z * (pass == 3 ? 1.0 : step(0.5, room.a)) * fade.x * fade.y * fade.z;
      vec3 back = (at - uDayFrom.xyz) / uDayFrom.w - p;
      // Points well in front of the surface. One level with it stands in the window's own opening, and
      // would draw a bright halo on the wall round the frame.
      if (pass < 2) w[k] *= smoothstep(-0.05, 0.45, -dot(back, face));
      if (pass == 0 || pass == 2) {
        // Stepped into the room, not through a wall: the point must see back to the surface itself.
        vec3 free = mix(behind, ahead, step(0.0, back)) * ${f.toFixed(2)} / 15.0;
        vec3 seen = clamp((free + 0.13 + step(${(f*14.5/15).toFixed(3)}, free) * 9.0 - abs(back)) / 0.25, 0.0, 1.0);
        w[k] *= seen.x * seen.y * seen.z;
      }
      lit[k] = w[k] > 0.0 ? dayFacing(q, n) : 0.0;
      sees |= ivec3(clear) << k;
      // Is the way open to the next point along each axis?
      // Seen from either end: one of the two may stand close to a wall behind it.
      vec3 whole = vec3(${Math.ceil(15/f).toFixed(1)});
      link |= ivec3(step(whole, ahead) * (1.0 - side)) << k;
      ivec3 before = ivec3(step(whole, behind) * side) << k;
      link |= ivec3(before.x >> 1, before.y >> 2, before.z >> 4);
    }
    int reaches = openWay(sees);
    for (int k = 0; k < 8; k++) {
      if ((reaches & (1 << k)) != 0 && w[k] > most) {
        most = w[k];
        home = 1 << k;
      }
    }
    // Only points joined to the nearest one through open air count. One outside a wall can see its way over
    // the slab and down again, and would light the corner of a closed room.
    for (int step3 = 0; step3 < 3; step3++) {
      home |= ((home & link.x) << 1) | ((home >> 1) & link.x);
      home |= ((home & link.y) << 2) | ((home >> 2) & link.y);
      home |= ((home & link.z) << 4) | ((home >> 4) & link.z);
    }
    for (int k = 0; k < 8; k++)
      if ((home & (1 << k)) != 0) {
        sum += lit[k] * w[k];
        weights += w[k];
      }
    if (weights <= 0.0002) continue;
    if (pass == 3) gap = sum / weights;
    else {
      float sure = smoothstep(0.0, 0.008, weights);
      found += left * sure * sum / weights;
      left *= 1.0 - sure;
      if (left < 0.02) return found / (1.0 - left);
    }
  }
  // A gap too tight for any point of the grid (behind a pillow, in the groove between two ribs): the points
  // in front of the surface, blended smoothly by their inverse, so that the darkest count most. Beside an outer
  // wall an average alone would bring the daylight outside into a closed room.
  vec3 g = (at - uDayFrom.xyz) / uDayFrom.w, i = floor(g);
  float least = 1e6, blend = 0.0, share = 0.0;
  for (int k = 0; k < 64; k++) {
    vec3 p = i + vec3(float(k & 3), float((k >> 2) & 3), float((k >> 4) & 3)) - 1.0, away = g - p;
    ivec3 q = ivec3(clamp(p, vec3(0.0), top));
    if (texelFetch(uDayWalls, q, 0).a < 0.5) continue;
    float lit = dayMean(q);
    vec3 near = max(1.0 - abs(away) * 0.5, 0.0);
    float weight = near.x * near.y * near.z * smoothstep(0.0, 0.5, -dot(away, face));
    least = min(least, lit);
    blend += weight / max(lit, 1e-6);
    share += weight;
  }
  if (share > 1e-4) return found + left * max(gap, share / blend);
  if (least < 1e5) return found + left * max(gap, 0.6 * least);
  return found + left * gap;
}
float builtHash(vec3 p) {
  p = fract(p * vec3(0.1031, 0.1030, 0.0973));
  p += dot(p, p.yxz + 33.33);
  return fract((p.x + p.y) * p.z);
}
float builtNoise(vec3 p) {
  vec3 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(builtHash(i), builtHash(i + vec3(1, 0, 0)), f.x), mix(builtHash(i + vec3(0, 1, 0)), builtHash(i + vec3(1, 1, 0)), f.x), f.y),
    mix(mix(builtHash(i + vec3(0, 0, 1)), builtHash(i + vec3(1, 0, 1)), f.x), mix(builtHash(i + vec3(0, 1, 1)), builtHash(i + vec3(1, 1, 1)), f.x), f.y),
    f.z);
}
float builtRelief(vec3 p) { return builtNoise(p * 34.0) * 0.6 + builtNoise(p * 90.0) * 0.4; }
void main() {`,y=`#include <lights_fragment_maps>
  #if defined( RE_IndirectDiffuse )
    {
      // The light from below is what one spot of ground sends up, seen from where the viewer stands: on a
      // lawn it painted every ceiling and soffit olive. A building stands on many grounds, and floors
      // and paving are nearer to it than the grass is, so little of that one colour is kept.
      float upward = inverseTransformDirection(normal, viewMatrix).y;
      iblIrradiance = mix(vec3(dot(iblIrradiance, vec3(0.2126, 0.7152, 0.0722))), iblIrradiance, mix(0.18, 1.0, smoothstep(-0.7, 0.5, upward)));
    }
    if (uDay > 0.0) {
      vec3 dayNormal = inverseTransformDirection(normal, viewMatrix);
      float reached = dayAt(vBuilt, inverseTransformDirection(nonPerturbedNormal, viewMatrix), dayNormal);
      irradiance = mix(irradiance, uDaySky * reached + irradiance * uDayKeep, uDay);
      if (uLampFrom.w > 0.0)
        irradiance += uDaySky * lampAt(vBuilt, inverseTransformDirection(nonPerturbedNormal, viewMatrix), dayNormal) * 2.0;
      iblIrradiance *= 1.0 - uDay * (1.0 - uDayKeep);
      #if defined( RE_IndirectSpecular )
        // A matt surface mirrors only the light of its own spot, not the bright view from the middle of the room.
        radiance = mix(radiance, uDaySky * reached * 0.3183 + radiance * uDayKeep, uDay * smoothstep(0.3, 0.6, material.roughness));
      #endif
    }
  #endif`,w=`#include <color_fragment>
  float builtPlain = 0.0;
  #if !defined(USE_MAP) && !defined(USE_COLOR)
    builtPlain = uBuiltOn * step(0.6, roughness) * step(0.99, opacity) * step(metalness, 0.35);
    if (builtPlain > 0.0) {
      float broad = builtNoise(vBuilt * 0.55) * 0.55 + builtNoise(vBuilt * vec3(2.3, 1.5, 2.3)) * 0.3 + builtNoise(vBuilt * 9.0) * 0.15;
      float bounce = exp(-max(vBuilt.y - uBuiltGround, 0.0) / 2.2);
      diffuseColor.rgb *= 1.0 + builtPlain * (broad - 0.5) * 0.13;
      diffuseColor.rgb *= mix(vec3(1.0), vec3(1.03, 1.0, 0.95), builtPlain * bounce * 0.7);
    }
  #elif defined(USE_MAP) && !defined(USE_ALPHATEST)
    // A finish with a picture repeats every metre or two: broad, faint changes of tone hide that.
    if (uBuiltOn > 0.5) {
      float cloud = builtNoise(vBuilt * 0.43) * 0.6 + builtNoise(vBuilt * vec3(1.3, 0.9, 1.3) + 7.0) * 0.4;
      diffuseColor.rgb *= 1.0 + (cloud - 0.5) * 0.2 * (1.0 - 0.7 * metalness);
    }
  #endif`,x=`
  #ifdef BUILT_STEEL
    float steelUp = 0.0;
    if (uBuiltOn > 0.5) {
      steelUp = (vec4(normalize(vNormal) * (gl_FrontFacing ? 1.0 : -1.0), 0.0) * viewMatrix).y;
      float dust = builtNoise(vBuilt * 1.7) * 0.6 + builtNoise(vBuilt * 7.0) * 0.4;
      diffuseColor.rgb *= mix(vec3(1.0), vec3(0.93, 0.89, 0.82), smoothstep(0.35, 1.0, steelUp) * smoothstep(0.25, 0.8, dust) * 0.75);
      diffuseColor.rgb *= 0.95 + 0.08 * builtNoise(vBuilt * vec3(0.6, 0.35, 0.6));
    }
  #endif`,b=`#include <roughnessmap_fragment>
  #ifdef BUILT_STEEL
    if (uBuiltOn > 0.5)
      roughnessFactor = clamp(0.24 + 0.2 * builtNoise(vBuilt * 2.6) + 0.16 * max(steelUp, 0.0), 0.0, 1.0);
  #endif`,k=`
  #ifdef BUILT_STEEL
    if (uBuiltOn > 0.5) {
      // Sprayed paint is never quite smooth: a fine ripple, seen from close by.
      float near = 1.0 - smoothstep(3.0, 14.0, length(vViewPosition));
      if (near > 0.0) {
        vec3 ripple = vec3(builtNoise(vBuilt * 55.0), builtNoise(vBuilt * 55.0 + 17.0), builtNoise(vBuilt * 55.0 + 31.0)) - 0.5;
        normal = normalize(normal + (viewMatrix * vec4(ripple, 0.0)).xyz * 0.045 * near);
      }
    }
  #endif`,z=`
  #if defined( BUILT_STEEL ) && defined( RE_IndirectDiffuse )
    if (uBuiltOn > 0.5) {
      float open = mix(0.5, 1.0, smoothstep(-0.85, 0.7, steelUp));
      irradiance *= open;
      iblIrradiance *= open;
      #if defined( RE_IndirectSpecular )
        radiance *= mix(0.55, 1.0, smoothstep(-0.4, 0.5, steelUp));
      #endif
    }
  #endif`,S=`#include <normal_fragment_maps>
  if (builtPlain > 0.0) {
    // The grain shows close by and fades before it would shimmer.
    float grain = 1.0 - smoothstep(4.0, 16.0, length(vViewPosition));
    if (grain > 0.0) {
      float h = builtRelief(vBuilt);
      vec3 rise = vec3(builtRelief(vBuilt + vec3(0.004, 0, 0)), builtRelief(vBuilt + vec3(0, 0.004, 0)), builtRelief(vBuilt + vec3(0, 0, 0.004))) - h;
      vec3 tilt = (viewMatrix * vec4(rise, 0.0)).xyz;
      tilt -= normal * dot(tilt, normal);
      normal = normalize(normal - tilt * grain * 0.55);
    }
    // Plaster is laid by hand: slow swells, a hand's width to an arm's length across, that raking light
    // brings out. Only upright faces; a floor or ceiling that waved would look wrong.
    float swell = 1.0 - smoothstep(9.0, 30.0, length(vViewPosition));
    if (swell > 0.0) {
      vec3 lay = vec3(builtNoise(vBuilt * vec3(3.1, 2.2, 3.1)), builtNoise(vBuilt * vec3(3.1, 2.2, 3.1) + 23.0), builtNoise(vBuilt * vec3(3.1, 2.2, 3.1) + 47.0)) - 0.5;
      lay += (vec3(builtNoise(vBuilt * 9.0), builtNoise(vBuilt * 9.0 + 23.0), builtNoise(vBuilt * 9.0 + 47.0)) - 0.5) * 0.5;
      vec3 lean = (viewMatrix * vec4(lay, 0.0)).xyz;
      float upright = 1.0 - smoothstep(0.2, 0.7, abs((vec4(normal, 0.0) * viewMatrix).y));
      normal = normalize(normal + (lean - normal * dot(lean, normal)) * 0.075 * swell * upright);
    }
  }`,D=`
  if (uBuiltOn * uBuiltSky > 0.5 && opacity < 0.75 && roughness < 0.3) {
    vec3 eye = isOrthographic ? vec3(0.0, 0.0, 1.0) : normalize(vViewPosition);
    float facing = clamp(abs(dot(eye, normal)), 0.0, 1.0);
    vec3 mirror = normalize((vec4(reflect(-eye, normal), 0.0) * viewMatrix).xyz);
    float up = mirror.y + (builtNoise(mirror * 3.0 + vBuilt * 0.12) - 0.5) * 0.22;
    vec3 seen = up > 0.0
      ? mix(vec3(0.72, 0.77, 0.80), vec3(0.34, 0.43, 0.52), smoothstep(0.0, 0.75, up))
      : mix(vec3(0.34, 0.36, 0.34), vec3(0.17, 0.18, 0.17), smoothstep(0.0, 0.5, -up));
    // Panes are never quite flat, so what they mirror is broken up.
    seen *= 0.82 + 0.36 * builtNoise(vBuilt * vec3(1.1, 0.7, 1.1) + mirror * 2.0);
    float share = 0.16 + 0.8 * pow(1.0 - facing, 3.0);
    // A dim room behind the pane, the sky over it.
    outgoingLight = mix(mix(vec3(0.07, 0.10, 0.12), diffuseColor.rgb, 0.25), seen, clamp(share + 0.12, 0.0, 1.0));
    diffuseColor.a = clamp(max(diffuseColor.a, 0.62) + share * 0.35, 0.0, 0.95);
  } else if (uBuiltOn > 0.5 && uBuiltSky < 0.5 && opacity < 0.75 && roughness < 0.3) {
    // The realistic view. A pane does two things: it takes a little of the light coming through, in its
    // own tint, and it mirrors what is in front of it, faintly when looked straight through and nearly
    // all of it at a slant. The two are mixed here into the one colour and cover the blending needs.
    vec3 eye = isOrthographic ? vec3(0.0, 0.0, 1.0) : normalize(vViewPosition);
    // Rolled glass is never quite flat: a slow wave across the pane bends what it mirrors.
    vec3 wave = vec3(builtNoise(vBuilt * 0.8), builtNoise(vBuilt * 0.8 + 19.0), builtNoise(vBuilt * 0.8 + 41.0)) - 0.5;
    vec3 pane = normalize(normal + (viewMatrix * vec4(wave, 0.0)).xyz * 0.022);
    if (dot(pane, eye) < 0.0) pane = -pane;
    float bent = 1.0 - clamp(dot(eye, pane), 0.0, 1.0);
    // Two faces of one pane, and the two panes of a double glazed unit.
    float mirrored = 0.15 + 0.85 * bent * bent * bent * bent * bent;
    float taken = 0.10 * opacity / 0.55;
    // The far face of the same pane is already counted in both.
    if (!gl_FrontFacing) {
      mirrored *= mix(1.0, 0.2, uDayIndoors);
      taken *= mix(1.0, 0.2, uDayIndoors);
    }
    // At night a lit room shows through far more than the dark sky mirrors.
    mirrored *= 1.0 - 0.45 * uDayKeep;
    // The room's own light on the pane is faint too, so it takes less from the view outside.
    taken *= 1.0 - 0.5 * uDayIndoors;
    #if defined(USE_ENVMAP) && defined(ENVMAP_TYPE_CUBE_UV)
      vec3 ahead = getIBLRadiance(eye, pane, 0.03);
    #else
      vec3 ahead = totalSpecular;
    #endif
    // Indoors by day a pane mirrors the room on this side of it, which is dim beside what is seen through it.
    float indoors = uDayIndoors;
    float cover = 1.0 - (1.0 - mirrored) * (1.0 - taken);
    // The mixing happens in screen brightness, where losing a fifth of the light barely shows: from
    // indoors, with the bright day behind the pane, that is what the eye sees.
    cover = mix(cover, 1.0 - pow(1.0 - cover, 0.45), indoors);
    // The sky is far brighter than the picture of it that the pane mirrors.
    outgoingLight = (ahead * mirrored * mix(1.8, 0.45, indoors) + totalDiffuse * 0.95 * taken * (1.0 - mirrored)) / max(cover, 0.01) + reflectedLight.directSpecular;
    float glint = clamp(dot(reflectedLight.directSpecular, vec3(0.2126, 0.7152, 0.0722)), 0.0, 1.0);
    diffuseColor.a = clamp(cover + glint * 0.6, 0.0, 0.98);
  }
  #ifdef BUILT_PAINT
  // A car's lacquer: a clear coat over the colour, mirroring the sky and the ground at a slant.
  if (uBuiltOn > 0.5) {
    vec3 eye = isOrthographic ? vec3(0.0, 0.0, 1.0) : normalize(vViewPosition);
    float facing = clamp(abs(dot(eye, normal)), 0.0, 1.0);
    vec3 mirror = normalize((vec4(reflect(-eye, normal), 0.0) * viewMatrix).xyz);
    vec3 seen = mix(vec3(0.16, 0.15, 0.14), mix(vec3(0.80, 0.84, 0.87), vec3(0.30, 0.40, 0.52), smoothstep(0.05, 0.8, mirror.y)), smoothstep(-0.04, 0.06, mirror.y));
    float light = dot(outgoingLight, vec3(0.2126, 0.7152, 0.0722)) / max(0.05, dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722)));
    outgoingLight = mix(outgoingLight, seen * clamp(light, 0.0, 1.2), 0.07 + 0.55 * pow(1.0 - facing, 4.0));
  }
  #endif
  // Indoors the picture is taken for the room, and sun on the floor or in the street outside is many times
  // brighter than that. It is held back as a camera's picture is: still the brightest, with its grain and joints.
  if (uDayIndoors > 0.0) {
    float bright = dot(outgoingLight, vec3(0.2126, 0.7152, 0.0722)) * uExposure;
    if (bright > 0.55) {
      // The last part grows with the light itself: seen from a dim room, a sunny street keeps its lights and darks.
      float held = 0.55 * (1.0 + 0.16 * log(bright / 0.55)) + 0.6 * (bright - 0.55) / uExposure;
      outgoingLight *= mix(1.0, min(1.0, held / bright), uDayIndoors);
    }
  }
  #include <opaque_fragment>`;function B(i){const a=i.ShaderChunk?.shadowmap_pars_fragment,u="float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;",d="shadow = (";if(!a||a.includes("softRing"))return;const s=a.indexOf(u),r=a.indexOf(d,s),l=a.indexOf(") * 0.2;",r);if(s<0||r<0||l<0)return;const e=a.slice(r,l+8);i.ShaderChunk.shadowmap_pars_fragment=a.slice(0,r)+`if ( shadowRadius < 0.5 ) {
      #ifdef USE_REVERSED_DEPTH_BUFFER
        float toSun = 1.0;
      #else
        float toSun = -1.0;
      #endif
      float softRing = 1.2, before = 1.2;
      for ( int k = 0; k < 4; k ++ ) {
        float ring = k == 0 ? 3.0 : k == 1 ? 7.0 : k == 2 ? 15.0 : 30.0;
        float deep = ring * texelSize.x / shadowRadius, lit = 0.0;
        for ( int i = 0; i < 4; i ++ )
          lit += texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( i, 4, phi + float( k ) ) * ring * texelSize, shadowCoord.z + toSun * deep ) );
        softRing += ( ring - before ) * ( 1.0 - lit * 0.25 );
        before = ring;
      }
      float nearer = max( 0.0, softRing - 2.0 ) * texelSize.x / shadowRadius * 0.35;
      shadow = 0.0;
      for ( int i = 0; i < 16; i ++ )
        shadow += texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( i, 16, phi ) * softRing * texelSize, shadowCoord.z + toSun * nearer ) );
      shadow *= 0.0625;
    } else `+e+a.slice(l+8)}function _(i){B(i);const a=i.MeshStandardMaterial?.prototype;if(!a||a.builtLook)return;a.builtLook=!0;const u=(e,o)=>{const n=new i.Data3DTexture(e,1,1,1);return Object.assign(n,{type:o,needsUpdate:!0}),n};t.daySky.value=new i.Color(1,1,1),t.dayFrom.value=new i.Vector4(0,0,0,1),t.daySize.value=new i.Vector3(1,1,1),t.dayGrid.value=u(new Float32Array(4),i.FloatType),t.dayWalls.value=u(new Uint8Array(4),i.UnsignedByteType),t.lampFrom.value=new i.Vector4(0,0,1,0),t.lampLevels.value=Array.from({length:c},()=>new i.Vector2);const d=new i.DataArrayTexture(new Float32Array(4),1,1,1);t.lamps.value=Object.assign(d,{type:i.FloatType,needsUpdate:!0});const s=new Map,r=(e,o)=>{let n=s.get(e);return n===void 0&&s.set(e,n=o()),n};a.onBeforeCompile=function(e){e.uniforms.uBuiltOn=t.on,e.uniforms.uBuiltGround=t.ground,e.uniforms.uBuiltSky=t.mirrorSky,e.uniforms.uDay=t.day,e.uniforms.uDaySky=t.daySky,e.uniforms.uDayGrid=t.dayGrid,e.uniforms.uDayWalls=t.dayWalls,e.uniforms.uDayFrom=t.dayFrom,e.uniforms.uDaySize=t.daySize,e.uniforms.uDayKeep=t.dayKeep,e.uniforms.uDayIndoors=t.dayIndoors,e.uniforms.uExposure=t.exposure,e.uniforms.uLamps=t.lamps,e.uniforms.uLampLevels=t.lampLevels,e.uniforms.uLampFrom=t.lampFrom;const{vertexShader:o,fragmentShader:n}=e;e.vertexShader=r(o,()=>o.replace("void main() {",v).replace("#include <begin_vertex>","#include <begin_vertex>"+m).replace("#include <project_vertex>",p)),e.fragmentShader=r(n,()=>n.replace("void main() {",g).replace("#include <color_fragment>",w+x).replace("#include <roughnessmap_fragment>",b).replace("#include <normal_fragment_maps>",S+k).replace("#include <lights_fragment_maps>",y+z).replace("#include <opaque_fragment>",D)),this.userData.plant&&(e.uniforms.uWind=t.wind,e.vertexShader=`#define BUILT_PLANT
`+e.vertexShader),this.userData.paint&&(e.fragmentShader=`#define BUILT_PAINT
`+e.fragmentShader),this.userData.steel&&(e.fragmentShader=`#define BUILT_STEEL
`+e.fragmentShader)},a.customProgramCacheKey=function(){const{steel:e,plant:o,paint:n}=this.userData;return"built-look-48"+(e?"-steel":o?"-plant":n?"-paint":"")};const l=i.MeshNormalMaterial?.prototype;l&&(l.onBeforeCompile=function(e){e.vertexShader=e.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
`+h);const o=this.userData.leaves;o&&(e.uniforms.uLeaves={value:o},e.vertexShader=e.vertexShader.replace("void main() {",`varying vec2 vLeaf;
void main() {
  vLeaf = uv;`),e.fragmentShader=e.fragmentShader.replace("void main() {",`uniform sampler2D uLeaves; varying vec2 vLeaf;
void main() {
  if (texture2D(uLeaves, vLeaf).g < 0.5) discard;`))},l.customProgramCacheKey=function(){return this.userData.leaves?"level-back-1-leaves":"level-back-1"})}export{t as builtLook,_ as installBuiltLook,c as lampStoreys,B as softenShadows};
