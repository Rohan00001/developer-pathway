
"use client";

import Image from "next/image";

interface BlasphemyCardProps {
  onClick: () => void;
}

export default function BlasphemyCard({
  onClick,
}: BlasphemyCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Reveal The Developer pathway"
      className="group relative aspect-[2/3] w-[260px] cursor-pointer transition-all duration-700 hover:-translate-y-3 hover:scale-[1.03] focus-visible:outline-none sm:w-[300px]"
    >
      {/* Golden outer glow */}
      <div className="absolute -inset-5 rounded-2xl bg-gold/20 opacity-40 blur-2xl transition duration-700 group-hover:opacity-100" />

      {/* Card frame */}
      <div className="relative h-full w-full overflow-hidden rounded-xl border border-gold/60 bg-background shadow-[0_20px_70px_rgba(0,0,0,0.7)]">

        {/* Gemini generated artwork */}
        <Image
          src="/images/developer/blasphemy-card.webp"
          alt="The Blasphemy Card of The Developer"
          fill
          priority
          sizes="(max-width: 640px) 260px, 300px"
          className="object-cover transition-transform duration-1000 group-hover:scale-105"
        />

        {/* Subtle dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/40" />

        {/* Inner ornamental border */}
        <div className="pointer-events-none absolute inset-2 border border-gold/50" />
        <div className="pointer-events-none absolute inset-3 border border-gold/20" />

        {/* Bottom title */}
        <div className="absolute inset-x-0 bottom-0 z-10 px-4 pb-7 pt-16 text-center">
          <p className="font-display text-xl tracking-[0.2em] text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
            THE DEVELOPER
          </p>

          <div className="mx-auto my-3 h-px w-28 bg-gradient-to-r from-transparent via-gold-light to-transparent" />

          <p className="font-serif text-sm italic tracking-widest text-parchment drop-shadow-lg">
            Pathway of Divine Creation
          </p>
        </div>

        {/* Hover glow */}
        <div className="pointer-events-none absolute inset-0 bg-gold/0 transition-colors duration-700 group-hover:bg-gold/[0.06]" />
      </div>

      <p className="absolute -bottom-12 left-0 w-full text-center font-display text-[10px] tracking-[0.3em] text-gold/60 transition-colors group-hover:text-gold-light">
        TOUCH THE DIVINE
      </p>
    </button>
  );
}
