import { Bone, Float32BufferAttribute, MathUtils, Skeleton, SkinnedMesh, Uint16BufferAttribute, Vector2, Vector3, Vector4 } from "three";
import { garmentDetails } from "./garmentDetails";
import { addSmile } from "./smile";

const { smoothstep } = MathUtils;
export const seatOffset = new Vector3(0, .355, .36);

// The original mesh includes arms tucked into its pocket. Follow the hoodie
// cross-section at each height, keeping the outer folds inside the new sleeves.
function fitJacket(p, n) {
  if (p.y <= .012 || p.y >= .57 || Math.abs(p.x) <= .068) return;
  const waist = 1 - smoothstep(p.y, .095, .34);
  const w = .193 + .024 * waist;
  const d = .171 + .028 * waist;
  const x = Math.abs(p.x) / w, z = (p.z + .02) / d;
  const r = (x ** 2.5 + Math.abs(z) ** 2.5) ** .4;
  const blend = smoothstep(p.y, .012, .078) * (1 - smoothstep(p.y, .435, .57))
    * smoothstep(Math.abs(p.x), .068, .13);
  const scale = 1 + blend * (1 / r - 1);
  p.x *= scale;
  p.z = (p.z + .02) * scale - .02;
  const outward = new Vector3(Math.sign(p.x) * x ** 1.5 / w, .21, Math.sign(z) * Math.abs(z) ** 1.5 / d);
  n.lerp(outward.normalize(), blend).normalize();
}

// Bend the thighs forward at the hips and keep the shins vertical below the knees.
function sit(p, n) {
  if (p.y >= -.077) return;
  const a = smoothstep(-p.y, .077, .195);
  const b = smoothstep(-p.y, .42, .555);
  const thigh = new Vector3(p.x, -.13 + p.z + .025, -.025 - p.y - .13);
  const shin = p.clone().add(seatOffset);
  p.lerp(thigh, a).lerp(shin, b);
  n.applyAxisAngle(new Vector3(1,0,0), -Math.PI / 2 * a * (1 - b));
}

// The original mesh has no skeleton. Weight the neck and lower jaw locally,
// preserving the atlas and the hoodie collar while the face turns and speaks.
export function seatedFigure(source) {
  const geometry = source.geometry.clone();
  addSmile(geometry);
  const { position, normal } = geometry.attributes;
  const indices = [], weights = [];
  const p = new Vector3(), n = new Vector3();
  for (let i = 0; i < position.count; i++) {
    p.fromBufferAttribute(position, i);
    n.fromBufferAttribute(normal, i);
    fitJacket(p, n);
    const head = smoothstep(p.y + .045 * smoothstep(p.z, .045, .086), .622, .716)
      * (1 - smoothstep(Math.abs(p.x), .09, .123) * (1 - smoothstep(p.y, .72, .795)));
    const jaw = head * smoothstep(p.z, .043, .1) * (1 - smoothstep(p.y, .716, .729));
    const torso = (1 - head) * smoothstep(p.y, .12, .32);
    indices.push(0, 1, 2, 3);
    weights.push(1 - head - torso, head - jaw, jaw, torso);
    sit(p, n);
    position.setXYZ(i, p.x, p.y, p.z);
    normal.setXYZ(i, n.x, n.y, n.z);
  }
  geometry.setAttribute("skinIndex", new Uint16BufferAttribute(indices, 4));
  geometry.setAttribute("skinWeight", new Float32BufferAttribute(weights, 4));
  geometry.computeBoundingSphere();
  const base = new Bone(), spine = new Bone(), neck = new Bone(), jaw = new Bone();
  spine.position.y = .2;
  neck.position.set(0, .495, .003);
  jaw.position.set(0, .044, .011);
  base.add(spine);
  spine.add(neck);
  neck.add(jaw);
  const material = source.material.clone();
  material.userData.expression = new Vector4();
  material.userData.gaze = new Vector2();
  material.onBeforeCompile = garmentDetails;
  const body = new SkinnedMesh(geometry, material);
  body.add(base);
  body.bind(new Skeleton([base, neck, jaw, spine]));
  body.castShadow = body.receiveShadow = true;
  return { body, neck, jaw, spine };
}
