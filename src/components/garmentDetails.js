import { facialMotion, skin } from "./facialShading";

// The body uses one atlas. Shade garment details in model space so that the
// weave and the sneaker trim stay fixed to the surface as the figure turns.
export function garmentDetails(shader) {
  shader.uniforms.expression = { value: this.userData.expression };
  shader.uniforms.gaze = { value: this.userData.gaze };
  const coordinate = "uniform vec4 expression;\nvarying vec3 vGarmentPosition;\n";
  shader.vertexShader = coordinate + shader.vertexShader.replace(
    "#include <begin_vertex>",
    "#include <begin_vertex>\nvGarmentPosition = position;" + facialMotion
  );
  shader.fragmentShader = "uniform vec2 gaze;\n" + coordinate + skin + shader.fragmentShader.replace(
    "#include <color_fragment>",
    `#include <color_fragment>
    vec3 p = vGarmentPosition;
    float sidePanel = smoothstep(.013,.075,p.y) * (1. - smoothstep(.421,.53,p.y))
      * smoothstep(.078,.13,abs(p.x));
    // Replace the baked pocket shadows on the reshaped side of the hoodie.
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.56,.41,.337), sidePanel);
    if (p.y > .63 && p.y < .828) {
      float skinMask = smoothstep(.63,.697,p.y) * (1. - smoothstep(.816,.828,p.y)) *
        (1. - smoothstep(.082,.09,abs(p.x))) * smoothstep(-.042,.022,p.z);
      diffuseColor.rgb = mix(diffuseColor.rgb,faceColor(p * 1000.,diffuseColor.rgb),skinMask);
    } else if (p.y > .828) {
      float rib = atan(p.x,p.z) * 103.;
      float band = 1. - smoothstep(.87,.875,p.y);
      float detail = 1. - smoothstep(1.4,4.,fwidth(rib));
      diffuseColor.rgb += vec3(.013,.015,.019) * (.45 + .55*band) * (1. + .47 * detail * cos(rib));
      diffuseColor.rgb *= 1. - .67 * (1. - smoothstep(.0004,.003,abs(p.y-.874)));
    } else if (p.y < -0.503) {
      // The front of the rubber sole curves up slightly at the toe.
      float height = p.y + 0.562 - 0.013 * smoothstep(0.49, 0.57, p.z);
      float seam = 1.0 - smoothstep(0.0006, 0.0026, abs(height));
      diffuseColor.rgb *= 1.0 - 0.42 * seam;
      if (height < 0.0) {
        diffuseColor.rgb *= mix(vec3(.25,.23,.21), vec3(.76,.73,.67), smoothstep(-.027,-.024,height));
      }
    } else if (p.y < 0.0) {
      // Lift the dark twill against the portfolio's near-black background.
      diffuseColor.rgb += vec3(.005, .009, .014) * smoothstep(-.5,-.43,p.y) * (1. - smoothstep(-.16,-.065,p.y));
    } else if (p.y < 0.59 || p.y > 0.835) {
      float thread = dot(p, vec3(1210., 420., 1150.));
      float detail = 1.0 - smoothstep(1.2, 4.2, fwidth(thread));
      diffuseColor.rgb *= 1.0 + .038 * detail * sin(thread) * sin(1560. * p.y);
    }`
  ).replace("#include <normal_fragment_maps>", `
    vec3 surfaceNormal = normal;
    #include <normal_fragment_maps>
    float face = smoothstep(.675,.699,p.y) * (1. - smoothstep(.815,.829,p.y))
      * smoothstep(.062,.093,p.z);
    float seam = 1. - smoothstep(.001,.009,abs(p.x));
    normal = normalize(mix(normal,surfaceNormal,max(sidePanel, face * (.64 + .36 * seam))));
    roughnessFactor = mix(roughnessFactor, .61, face);
  `);
}
