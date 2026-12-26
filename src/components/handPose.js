import { Euler, MathUtils, Quaternion, Vector3 } from "three";
import { clone } from "three/examples/jsm/utils/SkeletonUtils.js";
import { bow, handPhase } from "./animation.js";
import { flex, stroke, wristAt, yaw } from "./typing.js";

const { smootherstep: ease, lerp } = MathUtils;
const quarterTurn = Math.PI / 2;
const palmOut = new Quaternion().setFromEuler(new Euler(-quarterTurn - .08, .78, 0, "YXZ"));
const palmAxis = new Vector3(0, 1, 0);
const waveRotation = new Quaternion();

export function createHand(source) {
  const hand = clone(source);
  hand.castShadow = hand.receiveShadow = true;
  return hand;
}

// Work in the right half of the character's local space, in millimetres.
// The opposite arm mirrors this transform. A small lead disappears at contact.
export function poseHand(hand, time, side, reduced = false, motion) {
  const gathering = handPhase(time);
  const phase = gathering + .018 * side * Math.sin(Math.PI * gathering);
  const lift = ease(phase, 0, 1);
  const fold = ease(phase, .09, .76);
  const close = ease(phase, .31, 1);
  const press = ease(phase, .59, .97);
  const tap = stroke(time, side, motion?.pause);
  const typing = wristAt(time, tap, reduced);
  const nod = bow(time);
  const chest = 439 - 12 * nod + 2.3 * Math.sin(2.1 * time);
  const depth = 237 + 29 * nod + 2 * Math.cos(time * 2.1);

  // Give the hands room to turn. Bring them inward only after straightening
  // the fingers. The palm and wrist follow the chest through the bow.
  hand.position.set(
    lerp(typing.x + 8 * Math.sin(Math.PI * lift), 20, close),
    lerp(typing.y, chest, lift) + 36 * Math.sin(Math.PI * lift),
    lerp(typing.z, depth, lift) + 23 * Math.sin(Math.PI * lift)
  );
  hand.rotation.set(
    -(quarterTurn - .098 - .088 * nod) * ease(phase, .06, .9),
    yaw * (1 - fold),
    -quarterTurn * fold,
    "XZY"
  );
  // Arc the near hand clear of the laptop, then lead the wave with the wrist.
  const wave = side === 1 && motion ? motion.lift : 0;
  if (wave > 0) {
    const arc = Math.sin(Math.PI * wave);
    const sway = motion.sway;
    const wrist = hand.position;
    wrist.set(
      lerp(wrist.x, 437 + 15 * sway, wave) + 85 * arc,
      lerp(wrist.y, 673 - 14 * sway * sway, wave) + 24 * arc,
      lerp(wrist.z, 86 - 16 * sway, wave) + 85 * arc
    );
    waveRotation.setFromAxisAngle(palmAxis, sway).premultiply(palmOut);
    hand.quaternion.slerp(waveRotation, wave);
  }
  hand.morphTargetInfluences[0] = press;
  const bones = hand.skeleton.bones;
  for (let i = 0; i < 4; i++) {
    const { knuckle, pip, dip } = flex(i, typing.y, i === tap.finger ? tap.press : 0, reduced);
    const curl = 1 - ease(phase, .09 + .035 * i, .72 + .028 * i);
    const base = 1 + i * 3;
    bones[base].rotation.x = lerp(knuckle * curl, .018 + .012 * i, wave);
    bones[base].rotation.y = (i - 1.5) * .115 * wave;
    bones[base + 1].rotation.x = lerp(pip * curl, .06 + .022 * i, wave);
    bones[base + 2].rotation.x = lerp(dip * curl, .04, wave);
  }
  bones[13].rotation.set(lerp((.155 + .046 * tap.press) * (1 - fold), .055, wave),
    lerp(-.088 * (1 - fold), -.34, wave), 0);
  bones[14].rotation.x = .10 * (1 - fold);
  return lift;
}
