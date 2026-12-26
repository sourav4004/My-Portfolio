import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MathUtils } from "three";
import StudioLight from "./StudioLight";
import Glasses from "./Glasses";
import Wardrobe from "./Wardrobe";
import Arms from "./Arms";
import Desk from "./Desk";
import Laptop from "./Laptop";
import { seatedFigure } from "./readingPose";
import { advanceMotion, bow, captionAt, createMotion, duration } from "./animation";
import { expressionAt } from "./expression";
import StageOrbit from "./StageOrbit";
import "./greeting.css";

function Workspace({ active, reduced, onCaption, onFinish }) {
  const [{ scene }, hands] = useLoader(GLTFLoader, ["/streetwear.glb", "/hand.glb"]);
  const { body, neck, jaw, spine } = useMemo(() => seatedFigure(scene.children[0]), [scene]);
  const clock = useRef(createMotion());
  const figure = useRef(null);
  const hoodie = useRef(null);
  const scale = useThree(state => Math.min(state.viewport.height / 2.02, state.viewport.width / 1.54));
  const previousCaption = useRef("");
  const finished = useRef(false);
  const hovering = useRef(false);
  const waveArea = useRef(null);

  useFrame((_, delta) => {
    // A slow first WebGL frame should not skip the hands rising to meet.
    if (active) advanceMotion(clock.current, Math.min(delta, finished.current ? .085 : .15), hovering.current, reduced);
    const { time: t, focus, lift } = clock.current;
    // Keep the interaction active when the pointer follows the raised hand.
    waveArea.current.scale.setScalar(clock.current.held > .16 ? 1 : 0);
    const caption = captionAt(t);
    if (previousCaption.current !== caption) {
      previousCaption.current = caption;
      onCaption(caption);
    }
    if (t >= duration && !finished.current) {
      finished.current = true;
      onFinish(true);
    }
    const { expression, gaze } = body.material.userData;
    const { attention: look, checkKeys, scan } = expressionAt(t, expression, gaze, focus, lift);
    const mesh = figure.current;
    mesh.morphTargetInfluences[mesh.morphTargetDictionary.Smile] = expression.y;
    const breathing = .007 * Math.sin(t * 1.55) + .003 * Math.sin(t * 2.53);
    const bend = .1 * bow(t) + (1 - look) * (.074 + .011 * checkKeys) + .025 * focus + breathing;
    spine.rotation.set(bend, .1 * look, -.012 * look * (1 - focus));
    hoodie.current.rotation.copy(spine.rotation);
    const reading = .29 + .008 * Math.sin(t * 1.8) + .077 * checkKeys;
    const pitch = MathUtils.lerp(reading, -.14, look) + bow(t) * .29;
    const yaw = look * .70 + .009 * Math.sin(t * 1.3) + (1 - look) * scan * .075;
    const tilt = (1 - focus) * (-.05 * look + .014 * Math.sin(t * 1.74) + .009 * Math.sin(t * 2.55)) - .045 * lift;
    neck.rotation.set(pitch, yaw, tilt, "YXZ");
    jaw.rotation.set(.052 * expression.x + .009 * expression.y, 0, 0);
  }, -1);

  return (
    <group scale={scale}>
      <group rotation-y={-.85} position={[.29,-.115,-.17]}>
        <primitive ref={figure} object={body} />
        <Glasses neck={neck} />
        <pointLight position={[0,.42,.45]} color="#c8e5ff" intensity={.12} distance={.85} />
        <group scale={.001}>
          <Wardrobe ref={hoodie} />
          <Arms clock={clock} source={hands.scene.children[0]} spine={spine} reduced={reduced} />
          <Desk />
          <Laptop clock={clock} />
        </group>
        {/* A stable hit surface keeps the gaze engaged as the head lifts. */}
        <group visible={false}
          onPointerOver={event => { hovering.current = event.pointerType !== "touch"; }}
          onPointerOut={() => { hovering.current = false; }}>
          <mesh position={[0,.778,.045]} scale={[.13,.18,.155]}>
            <sphereGeometry args={[1,16,12]} />
          </mesh>
          <mesh ref={waveArea} position={[.42,.59,.095]} scale={0}>
            <capsuleGeometry args={[.115,.35,4,10]} />
          </mesh>
          <mesh position={[0,.29,.005]} scale={[.3,.39,.22]}>
            <sphereGeometry args={[1,16,12]} />
          </mesh>
          <mesh position={[0,.21,.187]} scale={[.285,.105,.204]}>
            <sphereGeometry args={[1,16,12]} />
          </mesh>
          {[-1,1].map(side => (
            <mesh key={side} position={[side * .13,-.34,.36]}>
              <capsuleGeometry args={[.09,.37,4,10]} />
            </mesh>
          ))}
        </group>
      </group>
      <mesh rotation-x={-Math.PI / 2} position-y={-.713}>
        <planeGeometry args={[1.9,1.9]} />
        <shaderMaterial transparent depthWrite={false}
          vertexShader={`
            varying vec2 vFloor;
            void main() {
              vFloor = position.xy;
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
            }
          `}
          fragmentShader={`
            varying vec2 vFloor;
            void main() {
              vec2 floorPoint = vec2(vFloor.x - .29, -vFloor.y + .17);
              vec2 local = mat2(.65998, -.75128, .75128, .65998) * floorPoint;
              vec2 feet = (vec2(abs(local.x),local.y) - vec2(.144,.39)) / vec2(.084,.17);
              vec2 base = vec2(abs(local.x) - .434, max(abs(local.y - .464) - .232, 0.));
              float shade = max(exp(-dot(feet,feet)), exp(-dot(base,base)*350.));
              float strength = 1. - smoothstep(.055,.58,dot(vFloor, vFloor));
              gl_FragColor = vec4(mix(vec3(.082,.11,.134),vec3(.006,.006,.01),shade), strength * .94);
            }
          `} />
      </mesh>
    </group>
  );
}

export default function Scene() {
  const frame = useRef(null);
  const [visible, setVisible] = useState(false);
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [caption, setCaption] = useState("");
  const [reduced] = useState(() => matchMedia("(prefers-reduced-motion: reduce)").matches);

  useEffect(() => {
    const timer = setTimeout(() => setStarted(true), 350);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting && entry.intersectionRatio >= (finished ? .01 : .35));
    }, { threshold: [.01, .35] });
    observer.observe(frame.current);
    return () => observer.disconnect();
  }, [finished]);

  const animate = visible && started;
  return (
    <div ref={frame} className="scene-frame"
      data-sequence={finished ? "working" : started ? "greeting" : "loading"}>
      <StageOrbit />
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute inset-x-[10%] bottom-[7%] h-[13%] rounded-[50%] bg-emerald-300/10 blur-2xl" />
        <Canvas className="[@media(hover:none)]:pointer-events-none! [&>div]:touch-pan-y!"
          shadows="percentage" camera={{ position: [0, 1.58, 5.5], fov: 22.4, near: 2, far: 9 }}
          frameloop={animate ? "always" : "demand"} dpr={[1, 1.5]} gl={{ alpha: true, antialias: true }}>
          <StudioLight />
          <hemisphereLight args={["#d2e0fc", "#978588", .52]} />
          <directionalLight position={[-3.8, 4.3, 3.0]} color="#fff1dd" intensity={2.05} castShadow
            shadow-mapSize={[1024, 1024]} shadow-camera-near={3.8} shadow-camera-far={8.5}
            shadow-camera-top={1.35} shadow-camera-bottom={-1.35}
            shadow-camera-left={-1.15} shadow-camera-right={1.15}
            shadow-normalBias={0.004} shadow-bias={-0.00025} shadow-radius={3.6} />
          <directionalLight position={[2.5, 2, -3.5]} color="#aee0f6" intensity={2.9} />
          <directionalLight position={[-2.5, .3, -3]} color="#cebcff" intensity={1.2} />
          <Suspense fallback={null}>
            <Workspace active={animate} reduced={reduced} onCaption={setCaption} onFinish={setFinished} />
          </Suspense>
        </Canvas>
      </div>
      <p role="status" aria-atomic="true" className="scene-caption">
        {caption && (
          <span key={caption} className="hero-greeting">
            <svg viewBox="0 0 34 30" aria-hidden="true" className="greeting-sparks">
              <path d="M14 21 4 18m15-4L11 5m17 6 1-8" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round"/>
            </svg>
            {caption.startsWith("I am ") ? <>I am <strong>{caption.slice(5)}</strong></> : caption}
          </span>
        )}
      </p>
    </div>
  );
}
