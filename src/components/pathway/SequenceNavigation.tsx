
"use client";

import { ChevronLeft, ChevronRight, Crown } from "lucide-react";
import type { Sequence } from "@/types/pathway";

interface SequenceNavigationProps {
  sequences: Sequence[];
  currentSequenceId: number;
  onNavigate: (sequence: Sequence) => void;
}

export default function SequenceNavigation({
  sequences,
  currentSequenceId,
  onNavigate,
}: SequenceNavigationProps) {
  // Keep the pathway in progression order: Sequence 9 → Sequence 0.
  const orderedSequences = [...sequences].sort(
    (a, b) => b.id - a.id
  );

  const currentIndex = orderedSequences.findIndex(
    (sequence) => sequence.id === currentSequenceId
  );

  if (currentIndex === -1) return null;

  const previousSequence =
    currentIndex > 0 ? orderedSequences[currentIndex - 1] : null;

  const nextSequence =
    currentIndex < orderedSequences.length - 1
      ? orderedSequences[currentIndex + 1]
      : null;

  return (
    <nav
      aria-label="Sequence navigation"
      className="mt-12 border-t border-gold/20 pt-8"
    >
      <div className="mb-6 flex items-center justify-center gap-3">
        <Crown className="h-4 w-4 text-gold" />

        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-gold/70">
          The Path of Ascension
        </span>

        <Crown className="h-4 w-4 text-gold" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Previous Sequence */}
        <button
          type="button"
          disabled={!previousSequence}
          onClick={() => {
            if (previousSequence) onNavigate(previousSequence);
          }}
          className="
            group flex items-center gap-3 rounded-lg
            border border-gold/20 p-4 text-left
            transition-all duration-300
            hover:border-gold/60 hover:bg-gold/5
            disabled:cursor-not-allowed disabled:opacity-30
            disabled:hover:border-gold/20 disabled:hover:bg-transparent
          "
        >
          <ChevronLeft className="h-5 w-5 shrink-0 text-gold transition-transform group-hover:-translate-x-1" />

          <div className="min-w-0">
            <span className="block font-mono text-[9px] uppercase tracking-[0.2em] text-foreground-muted">
              Previous
            </span>

            <span className="mt-1 block truncate font-display text-sm text-parchment">
              {previousSequence?.name ?? "Beginning"}
            </span>

            {previousSequence && (
              <span className="mt-1 block font-mono text-[9px] text-gold/70">
                SEQUENCE {previousSequence.id}
              </span>
            )}
          </div>
        </button>

        {/* Next Sequence */}
        <button
          type="button"
          disabled={!nextSequence}
          onClick={() => {
            if (nextSequence) onNavigate(nextSequence);
          }}
          className="
            group flex items-center justify-end gap-3 rounded-lg
            border border-gold/20 p-4 text-right
            transition-all duration-300
            hover:border-gold/60 hover:bg-gold/5
            disabled:cursor-not-allowed disabled:opacity-30
            disabled:hover:border-gold/20 disabled:hover:bg-transparent
          "
        >
          <div className="min-w-0">
            <span className="block font-mono text-[9px] uppercase tracking-[0.2em] text-foreground-muted">
              Next
            </span>

            <span className="mt-1 block truncate font-display text-sm text-parchment">
              {nextSequence?.name ?? "Final Divinity"}
            </span>

            {nextSequence && (
              <span className="mt-1 block font-mono text-[9px] text-gold/70">
                SEQUENCE {nextSequence.id}
              </span>
            )}
          </div>

          <ChevronRight className="h-5 w-5 shrink-0 text-gold transition-transform group-hover:translate-x-1" />
        </button>
      </div>

      {/* Progress indicator */}
      <div className="mt-6">
        <div className="mb-2 flex items-center justify-between">
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-foreground-muted">
            Pathway Progression
          </span>

          <span className="font-mono text-[10px] text-gold">
            {currentIndex + 1} / {orderedSequences.length}
          </span>
        </div>

        <div className="h-1 overflow-hidden rounded-full bg-background-tertiary">
          <div
            className="h-full rounded-full bg-gradient-to-r from-gold-dark via-gold to-gold-light transition-all duration-500"
            style={{
              width: `${
                ((currentIndex + 1) / orderedSequences.length) * 100
              }%`,
            }}
          />
        </div>
      </div>
    </nav>
  );
}
