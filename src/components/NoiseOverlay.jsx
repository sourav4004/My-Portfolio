export default function NoiseOverlay() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-999 opacity-[0.035] mix-blend-soft-light"
      style={{
        backgroundImage:
          "url('https://www.transparenttextures.com/patterns/noise.png')",
      }}
    />
  );
}