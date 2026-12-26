import test from "node:test";
import assert from "node:assert/strict";
import { Vector2, Vector3, Vector4 } from "three";
import { sculptSmile } from "../src/components/smile.js";
import { expressionAt } from "../src/components/expression.js";
import { duration } from "../src/components/animation.js";

test("both corners lift and widen with the cheeks while the nose stays steady", () => {
  function motion(x, y, z) {
    const change = new Vector3();
    sculptSmile(new Vector3(x, y, z), change);
    return change;
  }
  for (const side of [-1, 1]) {
    const lip = motion(side * 22, 724, 103);
    const cheek = motion(side * 41, 764, 96);
    assert.ok(lip.y > 5 && lip.y < 9 && side * lip.x > 2);
    assert.ok(cheek.y > 3 && cheek.z > 2);
  }
  assert.ok(motion(0, 762, 134).length() < .3);
  assert.ok(motion(0, 724, 114).length() < 1.5);
});

test("smile accompanies the palms meeting and relaxes as work starts", () => {
  const face = new Vector4(), gaze = new Vector2();
  const sample = t => {
    expressionAt(t, face, gaze);
    return face.clone();
  };
  assert.equal(sample(0).y, 0);
  assert.ok(sample(.5).y < sample(1.02).y);
  for (const t of [.56, .81, 1.05]) assert.ok(sample(t).x > .3);
  for (let t = 1; t < 2.01; t += .02) {
    assert.ok(sample(t).y > .88, "smile should hold through the bow");
    if (t >= 1.21) assert.equal(sample(t).x, 0, "lips should rest at the bottom of the bow");
  }
  assert.ok(sample(1.44).w > .92);
  assert.equal(sample(1.98).w, 0);
  assert.ok(sample(3.74).y > sample(4.37).y);
  assert.equal(sample(duration).y, 0);
  assert.equal(sample(30.1).y, 0);
});
