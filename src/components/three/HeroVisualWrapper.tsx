"use client";

import dynamic from "next/dynamic";
import Image from "next/image";

const HeroInfinityCanvas = dynamic(
  () =>
    import("@/components/three/HeroInfinityCanvas").then(
      (mod) => mod.HeroInfinityCanvas
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center">
        <Image
          src="/brand/infinity-rise-emblem.png"
          alt="Infinity Rise emblem"
          width={420}
          height={256}
          priority
          className="h-auto w-[72%] max-w-[380px] object-contain opacity-90 drop-shadow-[0_20px_40px_rgba(37,99,235,0.2)]"
        />
      </div>
    ),
  }
);

export function HeroVisualWrapper() {
  return (
    <div className="relative mx-auto aspect-[5/4] w-full max-w-[560px]">
      {/* Soft architectural halo behind the 3D canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-full bg-radial from-[#2563EB]/16 via-[#DBEAFE]/35 to-transparent blur-2xl"
      />

      {/* Precision vector orbital rings behind the 3D scene */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-[2rem] border border-[#DBEAFE]/80 bg-white/45 backdrop-blur-xs shadow-[0_24px_70px_-24px_rgba(8,27,69,0.14)]"
      >
        <div className="absolute inset-0 bg-grid-blueprint-fine rounded-[2rem] opacity-60" />
        <div className="absolute top-4 left-5 flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#2563EB]" />
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#64748B]">
            Infinity Core • Interactive 3D
          </span>
        </div>
        <div className="absolute right-5 bottom-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[#2563EB]/80">
          Rise Without Limits
        </div>
      </div>

      <div className="relative z-10 h-full w-full">
        <HeroInfinityCanvas />
      </div>
    </div>
  );
}
