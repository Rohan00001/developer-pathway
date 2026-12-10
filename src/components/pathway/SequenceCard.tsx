
"use client";

import Image from "next/image";
import { ArrowUpRight, Sparkles } from "lucide-react";

import type { Sequence } from "@/types/pathway";

interface SequenceCardProps {
  sequence: Sequence;
  isSelected?: boolean;
  onClick: (sequence: Sequence) => void;
}

export default function SequenceCard({
  sequence,
  isSelected = false,
  onClick,
}: SequenceCardProps) {
  const isSequenceZero = sequence.id === 0;

  return (
    <button
      type="button"
      onClick={() => onClick(sequence)}
      aria-label={`View ${sequence.name}, ${sequence.title}`}
      aria-pressed={isSelected}
      className={`
        group relative w-full overflow-hidden rounded-xl text-left
        transition-all duration-500
        hover:-translate-y-2
        focus-visible:outline-none
        ${
          isSequenceZero
            ? "border border-gold/70 shadow-[0_0_30px_rgba(198,161,91,0.12)] hover:shadow-[0_0_45px_rgba(198,161,91,0.25)]"
            : "border border-gold/20 hover:border-gold/60"
        }
        ${
          isSelected
            ? "ring-1 ring-gold/70 shadow-[0_0_25px_rgba(198,161,91,0.15)]"
            : ""
        }
      `}
    >
      {/* Artwork */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-background-secondary">

        <Image
          src={sequence.image}
          alt={`${sequence.name} artwork`}
          fill
          sizes="(max-width: 640px) 85vw, (max-width: 1024px) 40vw, 25vw"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Image overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#111218] via-[#111218]/10 to-transparent" />

        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-transparent" />

        {/* Ornamental frame */}
        <div className="pointer-events-none absolute inset-3 border border-gold/30 transition-colors duration-500 group-hover:border-gold/70" />

        {/* Sequence number */}
        <div className="absolute left-6 top-6 flex items-center gap-2">

          {isSequenceZero ? (
            <Sparkles className="h-4 w-4 text-gold-light" />
          ) : null}

          <span className="font-mono text-xs tracking-[0.25em] text-gold-light drop-shadow-lg">
            {sequence.title.toUpperCase()}
          </span>
        </div>

        {/* Special Sequence 0 indicator */}
        {isSequenceZero && (
          <div className="absolute right-6 top-6 rounded-full border border-gold/60 bg-black/50 px-3 py-1">
            <span className="font-mono text-[9px] tracking-[0.2em] text-gold-light">
              DIVINITY
            </span>
          </div>
        )}

        {/* Content */}
        <div className="absolute inset-x-0 bottom-0 p-6">

          <p className="mb-2 font-mono text-[9px] uppercase tracking-[0.3em] text-gold/80">
            {sequence.rank}
          </p>

          <h3
            className={`
              font-display text-lg leading-snug tracking-wide
              sm:text-xl
              ${
                isSequenceZero
                  ? "text-gold-light"
                  : "text-parchment"
              }
            `}
          >
            {sequence.name}
          </h3>

          <div className="my-3 h-px w-full bg-gradient-to-r from-gold/60 via-gold/20 to-transparent" />

          <p className="line-clamp-2 font-serif text-sm leading-relaxed text-foreground-muted">
            {sequence.authority}
          </p>

          {/* View action */}
          <div className="mt-5 flex items-center justify-between">

            <span className="font-mono text-[9px] tracking-[0.2em] text-gold/70">
              EXPLORE SEQUENCE
            </span>

            <ArrowUpRight className="h-4 w-4 text-gold/70 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-gold-light" />

          </div>
        </div>
      </div>
    </button>
  );
}
