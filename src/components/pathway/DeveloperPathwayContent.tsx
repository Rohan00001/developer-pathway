
"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, Sparkles } from "lucide-react";

import type { Pathway, Sequence } from "@/types/pathway";
import SequenceCard from "./SequenceCard";
import SequenceDetail from "./SequenceDetails";

interface DeveloperPathwayContentProps {
  pathway: Pathway;
}

export default function DeveloperPathwayContent({
  pathway,
}: DeveloperPathwayContentProps) {
  const [selectedSequence, setSelectedSequence] =
    useState<Sequence | null>(null);

  const sequences = [...pathway.sequences].sort(
    (a, b) => b.id - a.id
  );

  return (
    <main className="min-h-screen overflow-hidden">
      {selectedSequence ? (
        <SequenceDetail
          sequence={selectedSequence}
          sequences={sequences}
          onBack={() => setSelectedSequence(null)}
          onNavigate={setSelectedSequence}
        />
      ) : (
        <>
          {/* Pathway introduction */}
          <section className="relative isolate overflow-hidden px-6 py-20 text-center sm:py-28">
            <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(198,161,91,0.10),transparent_65%)]" />

            <div className="mx-auto max-w-4xl">
              <div className="relative mx-auto mb-8 h-28 w-28 sm:h-36 sm:w-36">
                <Image
                  src={pathway.symbol}
                  alt="The Developer pathway emblem"
                  fill
                  priority
                  sizes="144px"
                  className="object-contain drop-shadow-[0_0_25px_rgba(198,161,91,0.25)]"
                />
              </div>

              <div className="mb-5 flex items-center justify-center gap-3">
                <span className="h-px w-10 bg-gold/50" />
                <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-gold">
                  The Pathway of Divine Creation
                </span>
                <span className="h-px w-10 bg-gold/50" />
              </div>

              <h1 className="font-display text-4xl tracking-wide text-gold-light sm:text-6xl">
                {pathway.name}
              </h1>

              <p className="mt-4 font-serif text-xl italic text-parchment sm:text-2xl">
                {pathway.subtitle}
              </p>

              <p className="mx-auto mt-8 max-w-2xl font-serif text-base leading-8 text-foreground-muted sm:text-lg">
                {pathway.description}
              </p>

              <div className="gold-divider mx-auto mt-10 max-w-xs" />

              <div className="mt-8 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-gold/70">
                <Sparkles className="h-4 w-4" />
                Ten Sequences · One Divine Throne
                <Sparkles className="h-4 w-4" />
              </div>
            </div>
          </section>

          {/* Sequence collection */}
          <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
            <div className="mb-12 text-center">
              <h2 className="font-display text-2xl text-parchment sm:text-3xl">
                The Ten Sequences
              </h2>

              <p className="mt-3 font-serif text-sm italic text-foreground-muted sm:text-base">
                From the first inscription to the authority over all creation.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {sequences.map((sequence) => (
                <SequenceCard
                  key={sequence.id}
                  sequence={sequence}
                  onClick={setSelectedSequence}
                />
              ))}
            </div>

            <div className="mt-16 text-center">
              <div className="gold-divider mx-auto max-w-xs" />

              <p className="mt-6 font-serif text-sm italic text-foreground-muted">
                Every creation begins with an instruction.
              </p>
            </div>
          </section>
        </>
      )}
    </main>
  );
}
