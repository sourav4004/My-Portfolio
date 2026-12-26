import { useMemo } from "react";
import { Vector2 } from "three";
import { walnut } from "./walnut";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

function Block({ at, size, color, radius = 6, tilt = 0, metal = 0, timber = false }) {
  const [x, y, z] = size;
  const geometry = useMemo(() => new RoundedBoxGeometry(x, y, z, 2, radius), [x, y, z, radius]);
  return (
    <mesh geometry={geometry} position={at} rotation-x={tilt} castShadow receiveShadow>
      {timber
        ? <meshStandardMaterial color={color} roughness={.49} onBeforeCompile={walnut} />
        : <meshStandardMaterial color={color} roughness={metal ? .33 : .68} metalness={metal} />}
    </mesh>
  );
}

function Chair() {
  return (
    <group>
      <Block at={[0,-255,-2]} size={[510,100,460]} radius={45} color="#232936" />
      <Block at={[0,80,-240]} size={[486,710,97]} radius={48} color="#2a3036" tilt={-.11} />
      <Block at={[0,96,-282]} size={[380,560,46]} radius={20} color="#181d27" tilt={-.11} />
      <mesh position={[0,-416,-20]} castShadow>
        <cylinderGeometry args={[32,42,256,20]} />
        <meshStandardMaterial color="#636877" metalness={.42} />
      </mesh>
      {[0,1,2,3,4].map(n => (
        <group key={n} rotation-y={n * 2 * Math.PI / 5} position={[0,-528,-20]}>
          <Block at={[0,0,146]} size={[40,30,290]} color="#52565b" metal={.72} />
          <mesh position={[0,-37,268]} rotation-z={Math.PI / 2} castShadow>
            <cylinderGeometry args={[30,30,39,24]} />
            <meshStandardMaterial color="#242632" />
          </mesh>
        </group>
      ))}
    </group>
  );
}


// Revolve the outside, rolled lip and inner wall as one glazed ceramic shell.
const cup = [[0,1],[31,1],[35,2],[38,6],[40,15],[42,87],[42,91],
  [41,93],[39,94],[37,93],[36,91],[35,21],[31,15],[0,14]].map(p => new Vector2(...p));

function Coffee() {
  return (
    <group position={[350,148,497]} rotation-y={-.23}>
      <mesh position-y={2} receiveShadow castShadow>
        <cylinderGeometry args={[56,57,4,48]} />
        <meshStandardMaterial color="#38261d" roughness={.8} />
      </mesh>
      <mesh position-y={4} castShadow receiveShadow>
        <latheGeometry args={[cup,48]} />
        <meshStandardMaterial color="#226962" roughness={.22} />
      </mesh>
      <mesh position-y={86} rotation-x={-Math.PI / 2}>
        <circleGeometry args={[37,48]} />
        <meshStandardMaterial color="#32170b" roughness={.13} />
      </mesh>
      <mesh position-y={86.4} rotation-x={-Math.PI / 2}>
        <ringGeometry args={[34,36.5,48]} />
        <meshStandardMaterial color="#ad713a" />
      </mesh>
      <mesh position={[47,54,0]} scale={[.88,1.09,1]} castShadow>
        <torusGeometry args={[24,5.2,12,36]} />
        <meshStandardMaterial color="#226962" roughness={.23} />
      </mesh>
    </group>
  );
}

function Notebook() {
  return (
    <group position={[-381,148,491]} rotation-y={.13}>
      <Block at={[0,1,0]} size={[155,3,216]} color="#263538" />
      <Block at={[0,11,0]} size={[151,17,210]} color="#decfb0" />
      <Block at={[0,21,0]} size={[155,4,216]} color="#25383a" />
      <Block at={[51,23,0]} size={[9,2,216]} color="#10171a" />
      <group position={[-14,29,3]} rotation={[Math.PI / 2,0,.31]}>
        <mesh castShadow>
          <cylinderGeometry args={[5,5,128,16]} />
          <meshStandardMaterial color="#272829" metalness={.52} />
        </mesh>
        <mesh position-y={-64}>
          <coneGeometry args={[5,16,16]} />
          <meshStandardMaterial color="#ccb391" metalness={.7} />
        </mesh>
        <Block at={[0,45,-6]} size={[3,36,2]} color="#e3cfad" metal={.7} />
      </group>
    </group>
  );
}

function Support({ x }) {
  return (
    <group position-x={x}>
      <Block at={[0,99,472]} size={[70,34,410]} radius={4} color="#23272b" metal={.52} />
      <Block at={[0,-115,503]} size={[63,424,76]} radius={4} color="#333941" metal={.54} />
      <Block at={[0,-336,503]} size={[70,309,84]} radius={5} color="#2b3036" metal={.49} />
      <Block at={[0,-472,503]} size={[76,194,90]} radius={5} color="#2b3036" metal={.48} />
      <Block at={[0,-566,469]} size={[82,28,510]} radius={9} color="#353c44" metal={.7} />
      {[254,674].map(z => (
        <mesh key={z} position={[0,-588,z]} castShadow>
          <cylinderGeometry args={[24,28,16,24]} />
          <meshStandardMaterial color="#17171a" />
        </mesh>
      ))}
    </group>
  );
}

export default function Desk() {
  return (
    <group>
      <Chair />
      <Block at={[0,132,475]} size={[1040,32,510]} radius={6} color="#ae744a" timber />
      <Block at={[0,149,435]} size={[546,4,367]} radius={2} color="#2a3031" />
      <Support x={-434} />
      <Support x={434} />
      <Block at={[0,88,503]} size={[874,51,54]} color="#282e36" metal={.45} />
      <Coffee />
      <Notebook />
    </group>
  );
}
