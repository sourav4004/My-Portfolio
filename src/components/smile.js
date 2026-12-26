import { BufferAttribute, BufferGeometry, MathUtils, Vector3 } from "three";

const { smoothstep } = MathUtils;
const bell = (d, width) => Math.exp(-((d / width) ** 2));

// The face atlas is centred at x=0. These landmarks are in millimetres in the
// unposed mesh. The smile pulls the corners up and back, and lifts the cheek
// towards the outer eye while keeping the bridge of the nose still.
export function sculptSmile(point, change) {
  const x = Math.abs(point.x), y = point.y, z = point.z;
  const mask = smoothstep(z, 48, 86) * smoothstep(y, 669, 695) *
    (1 - smoothstep(y, 794, 807)) * (1 - smoothstep(x, 59, 80));
  if (!mask) return;
  const side = Math.tanh(point.x / 7);
  const cheek = bell(x - 41, 19) * bell(y - 764, 24);
  const corner = smoothstep(x, 4, 26) * bell(Math.max(0, x - 26), 15) * bell(y - 724, 16);
  const chin = bell(y - 702, 20) * bell(x - 31, 20);
  const jaw = bell(y - 709, 33) * smoothstep(x, 11, 48);
  const chinEdge = bell(y - 688, 16) * bell(x - 22, 15);
  const zygoma = bell(x - 49, 18) * bell(y - 774, 14);
  const hollow = bell(x - 48, 14) * bell(y - 743, 18);
  const bridge = bell(x, 9) * bell(y - 783, 23);
  const lips = bell(x, 20) * (bell(y - 718, 4.8) + .72 * bell(y - 729, 3.6));
  const philtrum = bell(y - 737, 7) * (bell(x - 4.2, 2.8) - .55 * bell(x, 3));
  const nostril = bell(x - 13, 6) * bell(y - 752, 5);
  const lowerLid = bell(x - 33, 15) * bell(y - 786, 6);
  const fold = bell(x - (23 + (742 - y) * .44), 4.6) * bell(y - 739, 14);
  const dimple = bell(x - 26, 5) * bell(y - 724, 5);

  // Neutral contours, shared by the greeting and the reading pose.
  point.x += mask * side * (3.1 * chin + 3.45 * jaw + 2.2 * zygoma - .67 * hollow);
  point.y -= mask * (3.1 * jaw + 2.1 * chinEdge);
  point.z += mask * (1.35 * lips + .72 * philtrum + 1.15 * nostril +
    1.1 * cheek + 1.18 * lowerLid + 1.9 * zygoma - 1.75 * hollow + 1.45 * bridge +
    3.1 * bell(x, 26) * bell(y - 694, 13) - 1.6 * bell(x, 11) * bell(y - 764, 13));

  const strength = mask * (1 + .052 * side);
  change.set(
    side * (4.25 * corner + 1.1 * cheek + .6 * nostril),
    7.35 * corner + 4.4 * cheek + .92 * lowerLid + 1.1 * nostril,
    3.65 * cheek + 1.12 * lowerLid - 2.2 * corner - 1.38 * dimple - .88 * fold - .94 * lips
  ).multiplyScalar(strength);
}

// Recalculate the change in surface normals once, preserving the original
// smoothed normals at UV seams. Three.js interpolates positions and lighting.
function faceNormals(index, position) {
  const surface = new BufferGeometry();
  surface.setIndex(index);
  surface.setAttribute("position", position);
  surface.computeVertexNormals();
  return surface.attributes.normal;
}

export function addSmile(geometry) {
  const { index, attributes: { position, normal } } = geometry;
  const original = faceNormals(index, position);
  const offsets = new BufferAttribute(new Float32Array(position.count * 3), 3);
  const posed = position.clone();
  const point = new Vector3(), delta = new Vector3();
  for (let i = 0; i < position.count; i++) {
    if (position.getY(i) < .669 || position.getY(i) > .807 || position.getZ(i) < .048) continue;
    point.fromBufferAttribute(position, i).multiplyScalar(1000);
    sculptSmile(point, delta.set(0, 0, 0));
    point.multiplyScalar(.001);
    delta.multiplyScalar(.001);
    position.setXYZ(i, point.x, point.y, point.z);
    offsets.setXYZ(i, delta.x, delta.y, delta.z);
    point.add(delta);
    posed.setXYZ(i, point.x, point.y, point.z);
  }
  const neutral = faceNormals(index, position);
  const smiling = faceNormals(index, posed);
  for (let i = 0; i < normal.array.length; i++) {
    normal.array[i] += neutral.array[i] - original.array[i];
    smiling.array[i] -= neutral.array[i];
  }
  geometry.normalizeNormals();
  offsets.name = "Smile";
  geometry.morphTargetsRelative = true;
  geometry.morphAttributes.position = [offsets];
  geometry.morphAttributes.normal = [smiling];
}
