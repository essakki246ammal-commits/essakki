export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#05070e]"
    >
      {/* Subtle architectural dot/grid texture */}
      <div
        className="absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(148, 163, 184, 0.28) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      {/* Deep navy and electric blue top-left glow */}
      <div className="animate-float-slow absolute -top-48 -left-40 h-[560px] w-[560px] rounded-full bg-gradient-to-br from-blue-600/25 via-indigo-700/18 to-transparent blur-3xl" />

      {/* Deep purple & electric blue right-side ambient orb */}
      <div className="animate-float-reverse absolute top-[22%] -right-36 h-[520px] w-[520px] rounded-full bg-gradient-to-bl from-purple-700/22 via-blue-700/14 to-transparent blur-3xl" />

      {/* Lower navy/purple atmospheric glow */}
      <div className="animate-float-slow absolute -bottom-52 left-[28%] h-[500px] w-[620px] rounded-full bg-gradient-to-tr from-indigo-900/30 via-purple-800/16 to-transparent blur-3xl" />

      {/* Subtle floating geometric accents */}
      <div className="animate-float-reverse absolute top-[18%] left-[12%] h-24 w-24 rounded-2xl border border-blue-400/10 bg-blue-500/[0.02] rotate-12" />
      <div className="animate-float-slow absolute top-[58%] right-[9%] h-32 w-32 rounded-3xl border border-purple-400/10 bg-purple-500/[0.02] -rotate-12" />
    </div>
  );
}
