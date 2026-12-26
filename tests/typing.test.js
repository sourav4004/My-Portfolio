import assert from "node:assert/strict";
import test from "node:test";
import { duration } from "../src/components/animation.js";
import { baseX, baseZ, flex, lengths, stroke, wristAt, yaw } from "../src/components/typing.js";

for (const side of [-1, 1]) {
  test(`hand ${side} moves smoothly and lands on the pressed key`, () => {
    let contacts = 0;
    let previous;
    // Sample a complete sequence and its wrap, independently projecting the
    // finger bones back onto the laptop's coordinate system.
    for (let ms = 0; ms <= 9000; ms++) {
      const t = duration + ms / 1000;
      const event = stroke(t, side);
      const wrist = wristAt(t, event);
      if (previous) {
        const step = Math.hypot(wrist.x - previous.x, wrist.z - previous.z);
        assert.ok(step < .65, `Wrist jumped ${step} mm at ${ms} ms`);
      }
      previous = wrist;
      lengths.forEach((length, i) => {
        const tap = i === event.finger ? event.press : 0;
        const { knuckle, pip, dip } = flex(i, wrist.y, tap);
        const pad = 8 - i * .51;
        const project = fn => (length - pad) * (
          .49 * fn(knuckle) + .31 * fn(knuckle + pip) + .2 * fn(knuckle + pip + dip)
        );
        const height = wrist.y - pad - project(Math.sin);
        const surface = 165.5 - (i === event.finger ? event.travel : 0);
        assert.ok(height >= surface - .001);
        if (tap !== 1) return;
        const x = baseX(i), z = baseZ(i) + project(Math.cos);
        const keyX = wrist.x + x * Math.cos(yaw) + z * Math.sin(yaw);
        const keyZ = wrist.z + z * Math.cos(yaw) - x * Math.sin(yaw);
        assert.ok(Math.abs(height - surface) < .001);
        assert.ok(Math.abs(keyX - event.col * 22) < .001);
        assert.ok(Math.abs(keyZ - (379 + event.row * 20)) < .001);
        contacts++;
      });
    }
    assert.ok(contacts > 600);
  });
}
