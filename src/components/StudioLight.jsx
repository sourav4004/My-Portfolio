import { useLayoutEffect } from "react";
import { useThree } from "@react-three/fiber";
import { PMREMGenerator } from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

// Bake a soft studio reflection once. No remote HDR or extra lighting passes per frame.
export default function StudioLight() {
  const get = useThree(state => state.get);
  useLayoutEffect(() => {
    const { gl, scene, invalidate } = get();
    const room = new RoomEnvironment();
    const generator = new PMREMGenerator(gl);
    const map = generator.fromScene(room, .045, .1, 100, { size: 128 });
    generator.dispose();
    room.dispose();
    scene.environment = map.texture;
    scene.environmentIntensity = .145;
    invalidate();
    return () => {
      scene.environment = null;
      map.dispose();
    };
  }, [get]);
  return null;
}
