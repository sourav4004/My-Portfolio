import { MathUtils } from "three";

export const duration = 4.85;
const { smootherstep: ease } = MathUtils;

export function createMotion() {
  return { time: 0, work: 0, held: 0, focus: 0, pause: 0, raise: 0, lift: 0, sway: 0 };
}

// One clock for the face and breathing, another for both hands and the keys.
// Retrace the arm's path on an early exit instead of snapping to the desk.
export function advanceMotion(motion, dt, hovering, reduced = false) {
  motion.time += dt;
  if (motion.time <= duration) {
    motion.work = motion.time;
    return;
  }
  motion.focus = MathUtils.damp(motion.focus, hovering ? 1 : 0, hovering ? 7 : 5.4, dt);
  motion.held = hovering ? motion.held + dt : 0;
  const raising = motion.held > .16 && motion.held < 1.7;
  motion.raise = MathUtils.clamp(motion.raise + (raising ? dt / .54 : -dt / .52), 0, 1);
  motion.lift = ease(motion.raise, 0, 1);
  const beat = motion.held - .65;
  const wave = ease(beat, -.1, .15) * (1 - ease(beat, .8, 1.1));
  const angle = wave * Math.sin(beat * Math.PI * 3.6) * (reduced ? .08 : .32);
  motion.sway = MathUtils.damp(motion.sway, angle, 24, dt);

  const resting = hovering || motion.raise > 0;
  motion.pause = MathUtils.clamp(motion.pause + (resting ? dt : -dt) / .14, 0, 1);
  if (!resting) motion.work += dt;
  else motion.work = Math.max(duration, motion.work);
}

export function captionAt(time) {
  if (time < .42 || time >= 4.32) return "";
  return time < 2.03 ? "Namaste 🙏" : "I am Sourav Singh";
}

// Linear progress lets the wrists, palms and fingers each ease once at their own pace.
export function handPhase(time) {
  return Math.max(0, Math.min(1, (time - .07) / .91, (duration - time) / (duration - 3.57)));
}

export function gesture(time) {
  return ease(handPhase(time), 0, 1);
}

export function bow(time) {
  return ease(time, .99, 1.39) * (1 - ease(time, 1.52, 2.09));
}

// Small jaw movements follow the two caption beats.
const syllables = [
  [.43,.56,.69,.46], [.69,.81,.94,.58], [.94,1.05,1.21,.39],
  [2.06,2.18,2.3,.65], [2.3,2.46,2.62,.87],
  [2.65,2.87,3.07,.93], [3.08,3.22,3.3,.48], [3.32,3.47,3.7,.4],
];

export function articulation(time) {
  if (time > 3.7) return 0;
  return syllables.reduce((amount, [start, middle, end, strength]) =>
    amount + strength * ease(time, start, middle) * (1 - ease(time, middle, end)), 0);
}
