import { useMemo, useRef } from "react";
import { useFrame, useLoader } from "@react-three/fiber";
import { Matrix4, SRGBColorSpace, TextureLoader } from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { stroke } from "./typing";

function Panel({ size, at, radius = 2, color = "#898d95", metal = 0.55 }) {
  const geometry = useMemo(() => new RoundedBoxGeometry(...size, 2, radius), [size, radius]);
  return (
    <mesh position={at} geometry={geometry} castShadow receiveShadow>
      <meshStandardMaterial color={color} metalness={metal} roughness={0.32} />
    </mesh>
  );
}

function Keyboard({ clock }) {
  const keys = useRef(null);
  const cap = useMemo(() => new RoundedBoxGeometry(20,3,17,1,1), []);
  const matrix = useMemo(() => new Matrix4(), []);
  useFrame(() => {
    const { work: time, pause } = clock.current;
    const left = stroke(time, -1, pause), right = stroke(time, 1, pause);
    let index = 0;
    for (let row = 0; row < 6; row++) {
      for (let col = -7; col <= 7; col++) {
        if (!row && Math.abs(col) < 3) continue;
        const event = col < 0 ? left : right;
        const travel = row === event.row && Math.abs(col) === event.col ? event.travel : 0;
        matrix.makeScale(1,1,row === 5 ? .65 : 1);
        matrix.setPosition(col*22, 7-travel, 121+row*20);
        keys.current.setMatrixAt(index++,matrix);
      }
    }
    keys.current.instanceMatrix.needsUpdate = true;
  });
  return (
    <>
      <Panel size={[336, 1, 121]} at={[0, 6, 170]} color="#343539" />
      <instancedMesh ref={keys} args={[cap,undefined,85]} receiveShadow>
        <meshStandardMaterial color="#191b21" />
      </instancedMesh>
      <Panel size={[108,3,17]} at={[0,7,121]} color="#191b21" radius={1} />
      <Panel size={[151, 1, 87]} at={[0, 6, 54]} color="#45484c" />
      <Panel size={[149, 1, 85]} at={[0, 6.4, 54]} />
    </>
  );
}

export default function Laptop({ clock }) {
  const [logo, screen] = useLoader(TextureLoader, ["/mark.svg", "/editor.svg"]);
  return (
    <group position={[0,157,258]}>
      <Panel size={[406, 12, 254]} at={[0,0,127]} radius={5} />
      <Keyboard clock={clock} />
      {[-1,1].map(side => (
        <group key={side}>
          <Panel size={[72, 10, 10]} at={[side * 144,6,247]} color="#191a1d" />
          <Panel size={[1, 4, 14]} at={[side * 203,0,195]} color="#141414" />
          <Panel size={[1, 4, 14]} at={[side * 203,0,217]} color="#141414" />
        </group>
      ))}
      <group position={[0,9,248]} rotation-x={0.54}>
        <Panel size={[406, 254, 8]} at={[0,127,0]} radius={4} color="#8b94a2" metal={.75} />
        <Panel size={[403, 251, 2]} at={[0,127,-4]} color="#101115" />
        <mesh position={[0,130,-5.2]} rotation-y={Math.PI}>
          <planeGeometry args={[389,230]} />
          <meshBasicMaterial map={screen} map-colorSpace={SRGBColorSpace} toneMapped={false} />
        </mesh>
        <mesh position={[0,127,4.2]}>
          <planeGeometry args={[70,39]} />
          <meshBasicMaterial map={logo} map-colorSpace={SRGBColorSpace} transparent toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}
