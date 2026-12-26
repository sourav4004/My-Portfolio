import assert from "node:assert/strict";
import test from "node:test";
import { Vector2, Vector4 } from "three";
import { advanceMotion, captionAt, createMotion, duration, gesture } from "../src/components/animation.js";
import { expressionAt } from "../src/components/expression.js";
import { stroke } from "../src/components/typing.js";

test("greet the viewer before bowing, then keep attention on the laptop", () => {
  const face = new Vector4(), gaze = new Vector2();
  assert.equal(captionAt(.65), "Namaste 🙏");
  assert.equal(captionAt(1.45), "Namaste 🙏");
  assert.ok(expressionAt(.65, face, gaze).attention > .95);
  assert.ok(gesture(1.25) > .99);
  assert.equal(captionAt(2.7), "I am Sourav Singh");
  for (let i = 0; i < 3000; i++) {
    const t = duration + i / 100;
    assert.equal(captionAt(t), "");
    assert.equal(gesture(t), 0);
    assert.equal(expressionAt(t, face, gaze).attention, 0);
    assert.ok(gaze.y < 0);
  }
});

test("the hands keep alternating through the end of the typing loop", () => {
  let last = 0;
  for (let i = 0; i < 2000; i++) {
    const t = duration + i / 100;
    if (stroke(t, -1).press > .9 || stroke(t, 1).press > .9) last = i;
    assert.ok(i - last <= 14, "Typing stalled at " + t);
  }
});

test("eye contact during work is steady and does not replay the greeting", () => {
  const face = new Vector4(), gaze = new Vector2();
  for (let i = 0; i < 300; i++) {
    const t = duration + 1 + i / 30;
    const { attention } = expressionAt(t, face, gaze, 1);
    assert.equal(attention, 1);
    assert.ok(Math.abs(gaze.x) < .5 && Math.abs(gaze.y) < .6);
    assert.ok(face.y > .5 && face.y < 1);
    assert.equal(face.x, 0);
    assert.equal(gesture(t), 0);
    assert.equal(expressionAt(t, face, gaze, 0).attention, 0);
    assert.ok(gaze.y < 0);
  }
});

test("hover pauses the keyboard, waves once, and resumes only after the hand returns", () => {
  const motion = createMotion();
  const tick = hover => advanceMotion(motion, 1 / 60, hover);
  while (motion.time < duration) {
    tick(true);
    assert.equal(motion.lift, 0);
    assert.equal(motion.work, Math.min(duration, motion.time));
  }
  for (let i = 0; i < 55; i++) tick(false);
  const start = motion.work;
  let left = false, right = false;
  for (let i = 0; i < 360; i++) {
    tick(true);
    assert.equal(motion.work, start);
    if (motion.lift > .8) assert.ok(motion.focus > .9);
    if (motion.sway > .12) right = true;
    if (motion.sway < -.12) left = true;
    if (i > 150) assert.equal(motion.lift, 0);
    if (i > 10) for (const side of [-1, 1]) {
      assert.equal(stroke(motion.work, side, motion.pause).press, 0);
      assert.equal(stroke(motion.work, side, motion.pause).travel, 0);
    }
  }
  assert.ok(left && right);
  for (let i = 0; i < 60; i++) tick(false);
  assert.ok(motion.work > start && motion.focus < .01);
  for (let i = 0; i < 54; i++) tick(true);
  assert.equal(motion.lift, 1);
  const second = motion.work;
  tick(false);
  assert.ok(motion.lift > .9);
  for (let i = 0; i < 60; i++) {
    tick(false);
    if (motion.lift > 0) assert.equal(motion.work, second);
  }
  assert.ok(motion.work > second && motion.pause === 0);
});
