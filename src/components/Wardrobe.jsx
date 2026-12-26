import { useMemo } from "react";
import { CatmullRomCurve3, TubeGeometry, Vector3 } from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

function cord(points, radius) {
  const path = new CatmullRomCurve3(points.map(point => new Vector3(...point)));
  return new TubeGeometry(path, points.length * 3, radius, 8);
}

// Coordinates follow the hoodie and shoe surfaces in the figure's millimetre group.
function shoelaces() {
  const rows = [
    [165, -866, 121], [158, -860, 104], [151, -851, 87],
    [145, -840, 71], [139, -825, 55], [134, -806, 40],
  ];
  const laces = [];
  for (let i = 1; i < rows.length; i++) {
    const [x, y, z] = rows[i - 1];
    const [nx, ny, nz] = rows[i];
    for (const sign of [-1, 1]) {
      laces.push(cord([
        [x - 28 * sign, y - 8, z],
        [(x + nx) / 2, (y + ny) / 2 + 3 + sign * 1.4, (z + nz) / 2],
        [nx + 28 * sign, ny - 9, nz],
      ], 2.5));
    }
  }
  return mergeGeometries(laces);
}

export default function Wardrobe({ ref }) {
  const laces = useMemo(() => shoelaces(), []);
  const ties = useMemo(() => [-1, 1].map(side => {
    const length = side > 0 ? 18 : 0;
    const end = [side * 37, 375 - length, 162 + length * .15];
    return {
      side, end,
      geometry: cord([
        [side * 32, 587, 60], [side * 32, 578, 78], [side * 34, 552, 90],
        [side * 38, 507, 114], [side * 42, 450, 143], end,
      ], 3.7),
    };
  }), []);

  return (
    <>
      {[-1, 1].map(side => (
        <mesh key={side} geometry={laces} scale-x={side} position={[0,355,360]} castShadow receiveShadow>
          <meshStandardMaterial color="#bab7ae" roughness={0.9} />
        </mesh>
      ))}
      <group ref={ref} position-y={200}>
        {ties.map(({ side, end, geometry }) => (
          <group key={side} position-y={-200}>
            <mesh geometry={geometry} castShadow receiveShadow>
              <meshStandardMaterial color="#c8af93" roughness={0.96} />
            </mesh>
            <mesh position={[side * 32, 586, 68]} rotation-x={-0.25}>
              <torusGeometry args={[6.1, 1.4, 8, 20]} />
              <meshStandardMaterial color="#846f60" metalness={0.55} />
            </mesh>
            <mesh position={end} rotation-x={-0.16} castShadow>
              <cylinderGeometry args={[4, 3.7, 21, 12]} />
              <meshStandardMaterial color="#85776d" metalness={0.5} roughness={0.32} />
            </mesh>
          </group>
        ))}
      </group>
    </>
  );
}
