
"use client";

import Image from "next/image";
import { useState } from "react";
import { BookOpen, Crown, Sparkles } from "lucide-react";

import type { Pathway, Sequence } from "@/types/pathway";

import SequenceCard from "./SequenceCard";
import SequenceDetail from "./SequenceDetails";

interface DeveloperPathwayClientProps {
  pathway: Pathway;
}

export default function DeveloperPathwayClient({
  pathway,
}: DeveloperPathwayClientProps) {
  const [selectedSequence, setSelectedSequence] = useState<Sequence | null>(
    null
  );

  const sequences = [...pathway.sequences].sort(
    (a, b) => b.id - a.id
  );

  return (
    <main className="min-h-screen overflow-hidden bg-background">
      {/* Hero Section */}
      <section className="relative flex min-h-[75vh] flex-col items-center justify-center px-6 py-24 text-center">
        <div className="absolute inset-0">
          <Image
            src="/images/developer/pathway-background.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-30"
          />

          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/70 to-background" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl">
          <div className="relative mx-auto mb-8 h-32 w-32 sm:h-40 sm:w-40">
            <Image
              src={pathway.symbol}
              alt="The Developer pathway emblem"
              fill
              priority
              sizes="160px"
              className="object-contain drop-shadow-[0_0_25px_rgba(198,161,91,0.3)]"
            />
          </div>

          <div className="mb-6 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-gold/60" />

            <span className="font-mono text-[10px] tracking-[0.35em] text-gold">
              PATHWAY OF DIVINE CREATION
            </span>

            <span className="h-px w-10 bg-gold/60" />
          </div>

          <h1 className="gold-text font-display text-4xl tracking-wider sm:text-6xl lg:text-7xl">
            {pathway.name.toUpperCase()}
          </h1>

          <p className="mt-5 font-serif text-xl italic text-parchment sm:text-2xl">
            {pathway.subtitle}
          </p>

          <p className="mx-auto mt-8 max-w-2xl font-serif text-base leading-8 text-foreground-muted sm:text-lg">
            {pathway.description}
          </p>

          <div className="mt-10 flex items-center justify-center gap-3">
            <Sparkles className="h-4 w-4 text-gold" />

            <span className="font-mono text-[10px] tracking-[0.3em] text-gold/80">
              THE ARCHITECTURE OF EXISTENCE
            </span>

            <Sparkles className="h-4 w-4 text-gold" />
          </div>
        </div>
      </section>

      {/* Sequence Overview */}
      {!selectedSequence ? (
        <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <div className="mb-14 text-center">
            <BookOpen className="mx-auto mb-5 h-7 w-7 text-gold" />

            <p className="mb-3 font-mono text-[10px] tracking-[0.3em] text-gold/70">
              THE TEN STEPS OF ASCENSION
            </p>

            <h2 className="font-display text-3xl text-parchment sm:text-4xl">
              The Path of the Creator
            </h2>

            <p className="mx-auto mt-5 max-w-xl font-serif leading-8 text-foreground-muted">
              From the first written instruction to the authority over all
              creation, every sequence reveals another fragment of the
              primordial design.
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
        </section>
      ) : (
        /* Sequence Detail */
        <SequenceDetail
          sequence={selectedSequence}
          sequences={sequences}
          onBack={() => setSelectedSequence(null)}
          onNavigate={setSelectedSequence}
        />
      )}

      {/* Divine Kingdom and Uniqueness */}
      {!selectedSequence && (
        <>
          {/* Divine Kingdom */}
          <section className="relative overflow-hidden border-y border-gold/20 py-24">
            <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-2">
              <div>
                <div className="mb-5 flex items-center gap-3">
                  <Crown className="h-5 w-5 text-gold" />

                  <span className="font-mono text-[10px] tracking-[0.3em] text-gold">
                    DIVINE KINGDOM
                  </span>
                </div>

                <h2 className="font-display text-3xl text-gold-light sm:text-4xl">
                  The Infinite Library
                </h2>

                <p className="mt-6 font-serif leading-8 text-foreground-muted">
                  Beyond ordinary dimensions lies the divine kingdom of
                  the Developer: an infinite sanctuary of architecture,
                  creation, and interconnected existence.
                </p>
              </div>

              <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-gold/30">
                <Image
                  src="/images/developer/Infinite-Library.webp"
                  alt="The Infinite Library"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </section>

          {/* Divine Uniqueness */}
          <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-24 md:grid-cols-2">
            <div className="relative order-2 aspect-[4/3] overflow-hidden rounded-xl border border-gold/30 md:order-1">
              <Image
                src="/images/developer/First-blueprint.webp"
                alt="The First Blueprint"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="order-1 md:order-2">
              <div className="mb-5 flex items-center gap-3">
                <Sparkles className="h-5 w-5 text-gold" />

                <span className="font-mono text-[10px] tracking-[0.3em] text-gold">
                  DIVINE UNIQUENESS
                </span>
              </div>

              <h2 className="font-display text-3xl text-gold-light sm:text-4xl">
                The First Blueprint
              </h2>

              <p className="mt-6 font-serif leading-8 text-foreground-muted">
                The primordial blueprint containing the architecture of
                existence itself. It is not merely a record of what exists,
                but the original design from which creation may be
                understood and shaped.
              </p>
            </div>
          </section>
        </>
      )}

      {/* Footer */}
      <footer className="border-t border-gold/20 px-6 py-12 text-center">
        <Sparkles className="mx-auto mb-5 h-5 w-5 text-gold/70" />

        <p className="font-display text-lg tracking-wider text-gold-light">
          THE DEVELOPER
        </p>

        <p className="mt-3 font-serif text-sm italic text-foreground-muted">
          The Creator of Instructions. The Architect of Infinite Systems.
        </p>

        <p className="mt-6 font-mono text-[9px] tracking-[0.25em] text-foreground-muted/50">
          THE FIRST AND FINAL COMPILER
        </p>
      </footer>
    </main>
  );
}
