export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Top-left deep burgundy/crimson radial glow */}
      <div className="animate-bg-glow absolute -left-32 -top-32 h-[540px] w-[540px] rounded-full bg-[radial-gradient(circle,rgba(225,29,72,0.28)_0%,rgba(136,19,55,0.12)_48%,transparent_75%)] blur-3xl" />

      {/* Center-right neon pink/maroon radial glow */}
      <div
        className="animate-bg-glow absolute -right-36 top-1/4 h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,rgba(255,46,110,0.22)_0%,rgba(110,16,45,0.14)_45%,transparent_75%)] blur-3xl"
        style={{ animationDelay: "-5s" }}
      />

      {/* Bottom warm maroon ambient glow */}
      <div
        className="animate-bg-glow absolute -bottom-40 left-1/3 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(190,18,60,0.24)_0%,rgba(76,5,25,0.1)_55%,transparent_78%)] blur-3xl"
        style={{ animationDelay: "-9s" }}
      />

      {/* Subtle architectural grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255, 190, 210, 0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 190, 210, 0.5) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
    </div>
  );
}
