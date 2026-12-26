import { BufferAttribute, BufferGeometry, DynamicDrawUsage, Vector3 } from "three";

const upperLength = 303;
const forearmLength = 298;
const sides = 64;
const elbowRadius = 130;
const forward = new Vector3(0, 0, 1);

// Distances along the sleeve from the elbow. The cuff rolls back just inside
// the wrist. All sections share vertices, including the bend and cuff seam.
const sections = [
  [-393, 2], [-386, 29], [-370, 56], [-349, 76], [-322, 88], [-287, 91],
  [-247, 88], [-199, 85], [-171, 83], [-150, 79], [-134, 82], [-118, 85],
  [-103, 82], [-87, 78], [-73, 81], [-60, 83], [-45, 82], [-30, 80],
  [-16, 82], [0, 84], [16, 83], [32, 79], [48, 76], [64, 75], [80, 74],
  [96, 73], [112, 73], [130, 71], [150, 69], [167, 67], [178, 62],
  [189, 66], [202, 68], [211, 64], [219, 55], [222, 46],
  [223, 45], [226, 47], [233, 47], [249, 44], [266, 41], [272, 40],
  [275, 37], [275, 29], [271, 19],
];

export function createSleeve() {
  const geometry = new BufferGeometry();
  const position = new BufferAttribute(new Float32Array(sections.length * sides * 3), 3);
  position.setUsage(DynamicDrawUsage);
  const colors = [], indices = [], rings = [];
  for (const [row, [distance, radius]] of sections.entries()) {
    const cuff = distance > 222;
    const ring = [];
    for (let i = 0; i < sides; i++) {
      const a = 2 * Math.PI * i / sides;
      const rib = Math.cos(32 * a);
      const drape = Math.sin(3 * a + distance * .007);
      const folds = Math.sin(distance * .065 + 2.9 * Math.sin(a + .3) + drape);
      const crease = Math.exp(-(((distance + 64) / 71) ** 2)) + .75 * Math.exp(-(((distance - 174) / 48) ** 2));
      const gather = Math.sin(6 * a + .01 * distance) * Math.exp(-(((distance + 188) / 117) ** 2));
      const r = radius * (1 + (cuff ? .016 * rib : .035 * drape + .101 * folds * crease + .052 * gather));
      const shade = cuff ? .77 + .055 * rib : .98 + .035 * drape + .08 * folds * crease;
      const along = !cuff && distance > -245 ? 5 * drape * crease : 0;
      ring.push([r * Math.cos(a), r * Math.sin(a), along]);
      colors.push(shade, shade * (cuff ? .95 : 1), shade * (cuff ? .91 : 1));
      if (row === 0) continue;
      const b = row * sides + i, c = row * sides + (i + 1) % sides;
      indices.push(b - sides, c - sides, b, c - sides, c, b);
    }
    rings.push(ring);
  }
  geometry.setIndex(indices);
  geometry.setAttribute("position", position);
  geometry.setAttribute("color", new BufferAttribute(new Float32Array(colors), 3));

  const shoulder = new Vector3(), elbow = new Vector3();
  const axis = new Vector3(), pole = new Vector3();
  const upper = new Vector3(), lower = new Vector3();
  const across = new Vector3(), depth = new Vector3(), tangent = new Vector3();
  const center = new Vector3(), v = new Vector3();

  function fit(hand, lift, spine, side) {
    // Mirror the moving shoulder into hand space before solving the two fixed
    // bone lengths. The elbow pole keeps the crook on the inside throughout.
    shoulder.set(side * 208, 293, -52).applyQuaternion(spine.quaternion);
    shoulder.set(shoulder.x * side, shoulder.y + 200, shoulder.z);
    axis.subVectors(hand.position, shoulder);
    const reach = axis.length();
    axis.normalize();
    const offset = (reach * reach + upperLength ** 2 - forearmLength ** 2) / (2 * reach);
    const radius = Math.sqrt(Math.max(0, upperLength ** 2 - offset ** 2));
    pole.set(260 + 11 * lift, 191 + 24 * lift, 42 + 66 * lift).sub(shoulder);
    pole.addScaledVector(axis, -axis.dot(pole)).normalize();
    elbow.copy(shoulder).addScaledVector(axis, offset).addScaledVector(pole, radius);
    upper.subVectors(elbow, shoulder).normalize();
    lower.subVectors(hand.position, elbow).normalize();
    across.crossVectors(upper, lower).normalize();

    // Align the skin inside the cuff with the same forearm, in hand space.
    const wrist = hand.skeleton.bones[15];
    wrist.quaternion.copy(hand.quaternion).invert();
    v.copy(lower).applyQuaternion(wrist.quaternion);
    wrist.quaternion.setFromUnitVectors(forward, v);

    let index = 0;
    for (let row = 0; row < sections.length; row++) {
      const d = sections[row][0];
      const t = Math.min(1, Math.max(0, .5 + .5 * d / elbowRadius));
      center.copy(elbow);
      if (t === 0 || t === 1) center.addScaledVector(t === 0 ? upper : lower, d);
      else center.addScaledVector(upper, -elbowRadius * (1 - t) ** 2)
        .addScaledVector(lower, elbowRadius * t ** 2);
      tangent.lerpVectors(upper, lower, t).normalize();
      depth.crossVectors(tangent, across);
      for (const [x,y,z] of rings[row]) {
        v.copy(center).addScaledVector(across, x).addScaledVector(depth, y).addScaledVector(tangent, z);
        position.setXYZ(index++, v.x, v.y, v.z);
      }
    }
    position.needsUpdate = true;
    geometry.computeVertexNormals();
    geometry.computeBoundingSphere();
  }
  return { geometry, fit, shoulder, elbow };
}
