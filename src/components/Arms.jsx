import { useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { createHand, poseHand } from "./handPose";
import { createSleeve } from "./sleeve";

function Arm({ side, clock, source, spine, reduced }) {
  const hand = useMemo(() => createHand(source), [source]);
  const sleeve = useMemo(() => createSleeve(), []);
  useFrame(() => {
    const lift = poseHand(hand, clock.current.work, side, reduced, clock.current);
    sleeve.fit(hand, lift, spine, side);
  });

  return (
    <group scale-x={side}>
      <mesh geometry={sleeve.geometry} castShadow receiveShadow>
        <meshStandardMaterial color="#c6ab98" roughness={.88} vertexColors />
      </mesh>
      <primitive object={hand} />
    </group>
  );
}

export default function Arms(props) {
  return [-1, 1].map(side => <Arm key={side} side={side} {...props} />);
}
