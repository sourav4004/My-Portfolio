import { MathUtils } from "three";
import { articulation, bow, duration } from "./animation.js";

const { smootherstep: ease, lerp } = MathUtils;
function pulse(t, start, peak, end) {
  return ease(t, start, peak) * (1 - ease(t, peak, end));
}

// Eyelids close briskly and open more slowly. Pauses between blinks vary,
// with an occasional second blink when attention shifts from screen to keys.
const blinks = [4.19, 7.35, 12.81, 13.14, 16.29, 20.68, 26.1];
export function expressionAt(t, face, eyes, contact = 0, lift = 0) {
  const beat = t % 29;
  let blink = ease(t, 1.18, 1.36) * (1 - ease(t, 1.53, 1.79));
  for (const at of blinks) blink += pulse(beat, at - .072, at, at + .151);
  // Meet the visitor's eyes just before the hands come together.
  const hello = ease(t, 0, .62) * (1 - ease(t, 3.88, 4.79));
  const attention = lerp(hello, 1, contact);
  const greeting = ease(t, .14, .94) * (1 - ease(t, 3.86, 4.76));
  const smile = greeting * (.71 + .29 * pulse(t, .19, 1.23, 3.14)
    + .24 * pulse(t, 3.24, 3.79, 4.5));
  const brows = .74 * pulse(t, .16, .61, 1.2) + .35 * pulse(t, 1.91, 2.4, 3.35);
  // The smile follows the gaze, brightens with the wave, then settles.
  const warmth = ease(contact, .25, 1) * (.65 + .29 * lift);
  face.set(articulation(t), smile + warmth, brows + .19 * lift, blink);

  const reading = (t - duration + 8.7) % 8.7;
  const checkKeys = pulse(reading, 1.25, 1.68, 2.72) + pulse(reading, 5.73, 6.04, 6.81);
  const scan = .35 - .7 * ease(reading, .5, .57) + .45 * ease(reading, 3.4, 3.48)
    + .42 * ease(reading, 4.1, 4.17) - .6 * ease(reading, 5.44, 5.51) + .43 * ease(reading, 7.54, 7.63);
  const focus = -.33 + .58 * ease(t, 1.65, 1.8) - .32 * ease(t, 3.23, 3.34);
  eyes.set(lerp(scan * 3, focus, attention),
    lerp(-1.6 - checkKeys * 2, .31, attention) - bow(t) * .75);
  return { attention, checkKeys, scan };
}
