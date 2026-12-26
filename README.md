# Interactive portfolio introduction

The technology strip scrolls in one row and includes a pause button. The project gallery uses native horizontal scroll snapping with mouse, wheel, touch and keyboard controls. ForgeFlow has an animated circuit illustration and a link to its source. Projects with a public demo can also provide a `live` URL. Contact topics use the original FormSubmit values so existing email subjects remain consistent.

The navigation tracks the visible section. The project cards open a native dialog with project details and arrow key navigation. The hero loads the React Three Fiber scene separately. The silent greeting starts once the character is visible. The captions show “Namaste 🙏” followed by “I am Sourav Singh” during a Namaste bow. The character then types continuously until a visitor hovers over him. He pauses, makes eye contact, smiles and waves once. His hands rest until the pointer leaves, then he resumes typing. The animation pauses offscreen. Reduced motion uses smaller finger and wrist movements.

The [CC0 streetwear figure](https://mint.gg/free-3d-models/man-in-streetwear) has local face geometry and baked shading. `readingPose.js` seats the mesh and rigs the torso, neck and jaw. `smile.js` builds a relative smile morph with matching surface normals once when the mesh loads. Its facial landmarks are specific to this figure. `animation.js` and `expression.js` synchronize the bow, cheek lift, mouth movement, gaze and eyelids. `facialShading.js` handles the skin, eyes and lips. The speech bubble is positioned relative to the hero canvas.

The character and `public/hand.glb` load together. `Arms.jsx` mirrors the rigged hand and `handPose.js` coordinates the wrists, fingers and palm contact during the bow. The hand uses millimetres. Its skeleton contains a wrist, three joints for each finger from index to little finger, two thumb joints and a forearm bone. The Press morph shapes the palm and fingertips at contact.

`sleeve.js` positions the elbow from the moving shoulder and wrist using fixed arm lengths. One mesh runs from shoulder to cuff. `typing.js` interleaves two repeating patterns and shares keystroke timing with `Laptop.jsx` so the keys depress with the fingertips. Run `node --test tests/*.test.js` to check focus, timing, arm lengths, palm contact and typing.

# Portfolio contact form

The React form sends submissions to [FormSubmit](https://formsubmit.co/documentation) over HTTPS. Gmail replies go to the email address the visitor supplied. FormSubmit processes submissions and retains them for 30 days.

The default build uses the public form ID in `src/sendContact.js`. No hosting credentials are required. Forks should set `VITE_FORMSUBMIT_ID` to their own public FormSubmit ID before publishing. An empty value disables sending. Vite includes this value in the browser bundle, so never use a password, private API key or activation link.

After changing the destination or domain, rebuild and submit a test from the deployed site. If FormSubmit requests activation, confirm the new origin from the destination mailbox. Verify the inbox and reply address before relying on delivery.

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
