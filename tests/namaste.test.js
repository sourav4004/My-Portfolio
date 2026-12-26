import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { Object3D, Vector3 } from "three";
import { createSleeve } from "../src/components/sleeve.js";
import { createHand, poseHand } from "../src/components/handPose.js";
import { advanceMotion, createMotion, duration, gesture } from "../src/components/animation.js";

const data = readFileSync(new URL("../public/hand.glb", import.meta.url));
const { scene } = await new GLTFLoader().parseAsync(Uint8Array.from(data).buffer, "");

test("the waving palm faces the viewer and the other hand rests at the keyboard", () => {
  const hand = createHand(scene.children[0]), resting = createHand(scene.children[0]);
  const sleeve = createSleeve(), spine = new Object3D();
  const motion = createMotion();
  const viewer = new Vector3(.75, .16, .66).normalize();
  const rest = new Vector3();
  advanceMotion(motion, duration + .12, false);
  for (let frame = 0; frame < 90; frame++) {
    advanceMotion(motion, 1 / 30, true);
    spine.rotation.set(.025, .1 * motion.focus, 0);
    poseHand(resting, motion.work, -1, false, motion);
    if (frame === 6) rest.copy(resting.position);
    if (frame > 6) assert.ok(rest.equals(resting.position));
    const lift = poseHand(hand, motion.work, 1, false, motion);
    sleeve.fit(hand, lift, spine, 1);
    assert.ok(Math.abs(hand.position.distanceTo(sleeve.elbow) - 298) < .001);
    if (motion.lift === 1) {
      assert.ok(hand.position.y > 600);
      assert.ok(new Vector3(0, -1, 0).applyQuaternion(hand.quaternion).dot(viewer) > .97);
    }
  }
  assert.ok(hand.position.y < 230);
  hand.skeleton.dispose();
  resting.skeleton.dispose();
  sleeve.geometry.dispose();
});

test("the palms clear one another and meet before the bow", () => {
  const point = new Vector3();
  for (const side of [-1, 1]) {
    const hand = createHand(scene.children[0]);
    const sleeve = createSleeve(), spine = new Object3D();
    const position = hand.geometry.attributes.position;
    for (let frame = 0; frame <= Math.ceil(duration * 30); frame++) {
      const t = frame / 30;
      const lift = poseHand(hand, t, side);
      spine.rotation.set(.1 * (1 - lift), .1 * lift, 0);
      sleeve.fit(hand, lift, spine, side);
      assert.ok(Math.abs(sleeve.shoulder.distanceTo(sleeve.elbow) - 303) < .001);
      assert.ok(Math.abs(hand.position.distanceTo(sleeve.elbow) - 298) < .001);
      hand.updateMatrixWorld(true);
      let nearest = Infinity, pads = 0, palm = 0;
      for (let i = 0; i < position.count; i += 3) {
        hand.getVertexPosition(i, point).applyMatrix4(hand.matrixWorld);
        nearest = Math.min(nearest, point.x);
        if (point.x < .5) {
          if (position.getZ(i) > 125) pads++;
          if (position.getZ(i) < 75) palm++;
        }
      }
      assert.ok(nearest >= -.1, `Hand crossed centre at ${t}s by ${-nearest}mm`);
      if (gesture(t) === 1) {
        assert.ok(pads > 10 && palm > 20, `Missing contact at ${t}s (${pads} pad, ${palm} palm)`);
      }
    }
    hand.skeleton.dispose();
    sleeve.geometry.dispose();
  }
});
