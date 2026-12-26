// Grain runs along the desk's long axis. Work in the same millimetre space as
// the rounded slab so the grain wraps continuously around its eased edges.
export function walnut(shader) {
  const varying = "varying vec3 vTimber;\n";
  shader.vertexShader = varying + shader.vertexShader.replace("#include <begin_vertex>",
    "#include <begin_vertex>\nvTimber = position;");
  shader.fragmentShader = varying + `
    float woodHash(vec2 p) {
      vec3 q = fract(vec3(p.xyx) * vec3(.1031,.11369,.13787));
      q += dot(q, q.yzx + 19.19);
      return fract((q.x + q.y) * q.z);
    }
    float grain(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      return mix(mix(woodHash(i), woodHash(i+vec2(1,0)), f.x),
                 mix(woodHash(i+vec2(0,1)), woodHash(i+vec2(1,1)), f.x), f.y);
    }
  ` + shader.fragmentShader.replace("#include <color_fragment>", `#include <color_fragment>
    vec3 p = vTimber;
    float board = floor((p.z + 255.) / 102.);
    float bend = grain(p.xz * vec2(.004,.012) + board * 7.);
    float along = p.z + .36 * p.y + 8. * bend + 2. * sin(.008 * p.x + board);
    float band = grain(vec2(p.x * .003, along * .042));
    float fibre = grain(vec2(p.x * .017, along * .18));
    float pores = grain(vec2(p.x * .043, along * .53));
    float rings = sin(along * .52 + band * 8. + 3. * fibre);
    float fine = 1. - smoothstep(1., 6., fwidth(along));
    float lightness = .38 + .25 * band + .19 * fibre + fine * (.09 * (pores - .5) + .046 * rings);
    lightness *= .85 + .20 * woodHash(vec2(board, 5.));
    float edge = smoothstep(0., 0.015, abs(fract((p.z + 255.) / 102. + .5) - .5));
    // Contact shading where the mat, book and coaster meet the wood.
    vec2 book = mat2(.992, .13, -.13, .992) * (p.xz - vec2(-381.,16.));
    float notebook = length(max(abs(book) - vec2(77.,108.), 0.));
    float mat = length(max(abs(p.xz - vec2(0., -40.)) - vec2(273.,183.), 0.));
    float cup = length(p.xz - vec2(350.,22.)) - 57.;
    float distanceToObjects = max(min(min(cup, mat), notebook), 0.);
    float contact = 1. - .72 * exp(-.105 * distanceToObjects) * smoothstep(11., 16., p.y);
    diffuseColor.rgb *= lightness * mix(.91, 1., edge) * contact;
  `);
}
