import { useMemo } from "react";
import { createPortal } from "@react-three/fiber";
import { CatmullRomCurve3, Shape, TubeGeometry, Vector3 } from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

function wire(points, radius, loop = false) {
  const path = new CatmullRomCurve3(points.map(p => new Vector3(...p)), loop);
  return new TubeGeometry(path, loop ? 48 : 16, radius, 8, loop);
}

function spectacles() {
  const outline = [[-27,5],[-25,14],[-11,17],[12,17],[26,13],[27,2],
    [23,-13],[14,-19],[-9,-19],[-21,-14]];
  const lens = new Shape();
  const rim = wire(outline.map(([x,y]) => [x,y,0]), 1.38, true);
  const curve = rim.parameters.path;
  curve.getPoints(48).forEach(({x, y}, i) => {
    if (i) lens.lineTo(x,y);
    else lens.moveTo(x,y);
  });
  const side = wire([[26,9,0],[33,9,-1],[36,9,-10],[39,9,-93],[39,5,-118],[38,-10,-130]],1.5);
  const bridge = wire([[-9,4,0],[0,7,2],[9,4,0]],1.5);
  return { lens, frames: mergeGeometries([rim, side]), bridge };
}

export default function Glasses({ neck }) {
  const { frames, lens, bridge } = useMemo(() => spectacles(), []);
  return createPortal(
    <group position={[0,.101,.116]} scale={.001}>
      <mesh geometry={bridge}>
        <meshStandardMaterial color="#382e27" roughness={.33} metalness={.63} />
      </mesh>
      {[-1,1].map(side => (
        <group key={side} position-x={side * 35} scale-x={side} rotation-y={side * .05}>
          <mesh geometry={frames}>
            <meshStandardMaterial color="#252222" roughness={.33} metalness={.6} />
          </mesh>
          <mesh>
            <shapeGeometry args={[lens]} />
            <meshStandardMaterial color="#9ac4cf" roughness={.14} transparent opacity={.13} depthWrite={false} />
          </mesh>
        </group>
      ))}
    </group>,
    neck
  );
}
