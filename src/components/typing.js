import { MathUtils } from "three";
import { duration } from "./animation.js";

const { smootherstep: ease, lerp } = MathUtils;

// All lengths and key centres use the same millimetre coordinates as Laptop.
// Interleave the hands. The last keystroke leads straight into the first,
// without resetting to a rest position at the end of each phrase.
const patterns = [
  [[0,2,2],[2,4,3],[1,3,2],[0,1,3],[3,5,2],[1,3,2],[0,2,1],[1,3,2],
   [0,2,3],[1,3,3],[2,4,2],[1,3,2],[0,1,2],[1,3,3],[2,4,2],[0,2,1],
   [1,3,2],[0,2,2],[3,5,2],[1,3,2],[0,2,3],[1,3,2],[0,2,2],[2,4,2]],
  [[1,3,3],[0,2,2],[2,4,2],[1,3,3],[0,2,1],[0,1,3],[1,3,2],[3,5,2],
   [2,4,3],[0,2,2],[1,3,2],[0,2,2],[2,4,2],[0,2,3],[1,3,2],[0,1,2],
   [2,4,2],[1,3,3],[2,4,2],[0,2,2],[2,4,3],[1,3,2],[2,4,2],[1,3,2]],
];
const interval = .15;
const cycle = patterns[0].length * interval * 2;
const phrase = patterns.map((keys, hand) => {
  const events = keys.map((key, i) => {
    const n = 2 * i + hand;
    return [.116 + n * interval + .009 * Math.sin(2.31 * n), ...key];
  });
  const last = events.at(-1);
  return [[last[0] - cycle, ...keys.at(-1)], ...events, [events[0][0] + cycle, ...keys[0]]];
});

export const lengths = [78, 86, 80, 66];
export const yaw = -.19;
export const baseX = i => -30 + 20 * i;
export const baseZ = i => [79,82,79,73][i];
const pad = i => 8 - i * .51;
const keyTop = 165.5;

export function stroke(time, side, pause = 0) {
  const t = Math.max(0, time - duration) % cycle;
  const sequence = phrase[side > 0 ? 1 : 0];
  const index = sequence.findIndex(event => event[0] > t);
  const prev = sequence[index - 1], next = sequence[index];
  const nearest = t - prev[0] < next[0] - t ? prev : next;
  const [at, finger, col, row] = nearest;
  const d = t - at;
  const press = ease(d, -.109, -.018) * (1 - ease(d, .02, .113)) * (1 - ease(pause, 0, 1));
  return { finger, col, row, press, prev, next, t, travel: 1.35 * ease(press, .9, 1) };
}

// A two-joint curl sets the arch. Solve the knuckle rotation from the vertical
// distance to the key so each fingertip lands at the keycap, even on short fingers.
export function flex(i, height, tap, reduced = false) {
  const length = lengths[i] - pad(i);
  const pip = .66 - .2 * tap + .022 * i;
  const dip = pip * .58;
  const down = length * (.31 * Math.sin(pip) + .2 * Math.sin(pip + dip));
  const out = length * (.49 + .31 * Math.cos(pip) + .2 * Math.cos(pip + dip));
  const reach = Math.hypot(down, out);
  const drop = height - keyTop - pad(i) - (1 - tap) * (reduced ? 6 : 15 + i * .9)
    + 1.35 * ease(tap, .9, 1);
  const knuckle = Math.asin(drop / reach) - Math.atan2(down, out);
  return { knuckle, pip, dip, extension: Math.sqrt(reach * reach - drop * drop) };
}

function overKey(event, height) {
  const [,finger,col,row] = event;
  const { extension } = flex(finger, height, 1);
  const x = baseX(finger);
  const z = baseZ(finger) + extension;
  return {
    x: col * 22 - (x * Math.cos(yaw) + z * Math.sin(yaw)),
    z: 379 + row * 20 - (z * Math.cos(yaw) - x * Math.sin(yaw)),
  };
}

// Glide directly between the two target keys. Hold still during key contact.
export function wristAt(time, { prev, next, press, t }, reduced = false) {
  const height = reduced ? 212 : 218 + 2.1 * Math.sin(time * 3.19) - 5.8 * press;
  const from = overKey(prev, height);
  const to = overKey(next, height);
  const blend = ease(t, prev[0] + .027, next[0] - .027);
  return {
    x: lerp(from.x, to.x, blend),
    y: height,
    z: lerp(from.z, to.z, blend),
  };
}
