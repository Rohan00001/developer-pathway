
"use client";

import Image from "next/image";
import {
  ArrowLeft,
  BookOpen,
  Crown,
  Gem,
  ScrollText,
  Sparkles,
} from "lucide-react";

import type { Sequence } from "@/types/pathway";
import SequenceNavigation from "./SequenceNavigation";

interface SequenceDetailProps {
  sequence: Sequence;
  sequences: Sequence[];
  onBack: () => void;
  onNavigate: (sequence: Sequence) => void;
}

export default function SequenceDetail({
  sequence,
  sequences,
  onBack,
  onNavigate,
}: SequenceDetailProps) {
  const isSequenceZero = sequence.id === 0;

  return (
    <article className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Back button */}
      <button
        type="button"
        onClick={onBack}
        className="group mb-10 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-foreground-muted transition-colors hover:text-gold-light"
      >
        <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
        Return to the Pathway
      </button>

      {/* Sequence heading */}
      <header className="mb-12 text-center">
        <div className="mb-5 flex items-center justify-center gap-3">
          <span className="h-px w-12 bg-gold/50" />
          <span className="font-mono text-xs tracking-[0.3em] text-gold">
            SEQUENCE {sequence.id}
          </span>
          <span className="h-px w-12 bg-gold/50" />
        </div>

        <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.35em] text-foreground-muted">
          {sequence.rank}
        </p>

        <h1
          className={`font-display text-3xl tracking-wide sm:text-5xl ${
            isSequenceZero ? "gold-text" : "text-parchment"
          }`}
        >
          {sequence.name}
        </h1>

        <p className="mt-4 font-serif text-lg italic text-foreground-muted sm:text-xl">
          {sequence.title}
        </p>

        {isSequenceZero && (
          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/5 px-4 py-2">
            <Crown className="h-4 w-4 text-gold" />
            <span className="font-mono text-[10px] tracking-[0.2em] text-gold-light">
              TRUE DIVINITY
            </span>
          </div>
        )}
      </header>

      {/* Main artwork and information */}
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div className="relative mx-auto w-full max-w-lg">
          <div className="absolute -inset-3 rounded-xl border border-gold/20" />

          <div className="relative aspect-[3/4] overflow-hidden rounded-lg border border-gold/30 bg-background-secondary">
            <Image
              src={sequence.image}
              alt={`${sequence.name} artwork`}
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 45vw"
              className="object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#111218]/80 via-transparent to-transparent" />

            <div className="absolute bottom-0 left-0 right-0 p-6">
              <p className="font-mono text-[10px] tracking-[0.3em] text-gold-light">
                THE DEVELOPER PATHWAY
              </p>
              <h2 className="mt-2 font-display text-2xl text-parchment">
                {sequence.name}
              </h2>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          {/* Description */}
          <section className="mystical-panel rounded-xl p-6 sm:p-8">
            <div className="mb-5 flex items-center gap-3">
              <BookOpen className="h-5 w-5 text-gold" />
              <h2 className="font-display text-xl text-gold-light">
                Description
              </h2>
            </div>

            <p className="font-serif text-base leading-8 text-foreground-muted">
              {sequence.description}
            </p>
          </section>

          {/* Authority */}
          <section className="mystical-panel rounded-xl p-6 sm:p-8">
            <div className="mb-5 flex items-center gap-3">
              <Gem className="h-5 w-5 text-gold" />
              <h2 className="font-display text-xl text-gold-light">
                Authority
              </h2>
            </div>

            <p className="font-serif text-base leading-8 text-foreground-muted">
              {sequence.authority}
            </p>
          </section>
        </div>
      </div>

      {/* Abilities */}
      {sequence.abilities.length > 0 && (
        <section className="mt-16">
          <div className="mb-8 text-center">
            <Sparkles className="mx-auto mb-3 h-6 w-6 text-gold" />
            <h2 className="font-display text-2xl text-gold-light sm:text-3xl">
              Abilities & Powers
            </h2>
            <p className="mt-2 font-serif text-sm italic text-foreground-muted">
              Gifts bestowed upon those who ascend this sequence.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {sequence.abilities.map((ability, index) => (
              <div
                key={`${ability.name}-${index}`}
                className="mystical-panel rounded-lg p-6 transition-colors hover:border-gold/40"
              >
                <div className="mb-3 flex items-center justify-between gap-3">
                  <h3 className="font-display text-lg text-parchment">
                    {ability.name}
                  </h3>

                  <span className="shrink-0 rounded-full border border-gold/30 px-2 py-1 font-mono text-[9px] text-gold">
                    {ability.category}
                  </span>
                </div>

                <p className="font-serif text-sm leading-7 text-foreground-muted">
                  {ability.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Advancement ritual */}
      <section className="mt-16">
        <div className="mb-8 text-center">
          <ScrollText className="mx-auto mb-3 h-6 w-6 text-gold" />

          <h2 className="font-display text-2xl text-gold-light sm:text-3xl">
            Advancement Ritual
          </h2>

          <p className="mt-2 font-serif text-sm italic text-foreground-muted">
            The trial that must be fulfilled to transcend this sequence.
          </p>
        </div>

        <div className="mystical-panel rounded-xl border border-gold/30 p-6 sm:p-10">
          <h3 className="mb-5 text-center font-display text-xl text-parchment sm:text-2xl">
            {sequence.ritual.name}
          </h3>

          <p className="mb-8 font-serif leading-8 text-foreground-muted">
            {sequence.ritual.description}
          </p>

          <div className="mb-8">
            <h4 className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-gold">
              Requirements
            </h4>

            <ul className="space-y-4">
              {sequence.ritual.requirements.map((requirement, index) => (
                <li
                  key={`${index}-${requirement}`}
                  className="flex items-start gap-3"
                >
                  <Sparkles className="mt-1 h-4 w-4 shrink-0 text-gold/70" />

                  <span className="font-serif text-sm leading-7 text-foreground-muted">
                    {requirement}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mb-8 rounded-lg border border-gold/20 bg-gold/5 p-5">
            <h4 className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-gold">
              Final Condition
            </h4>

            <p className="font-serif leading-8 text-parchment">
              {sequence.ritual.finalCondition}
            </p>
          </div>

          <div>
            <h4 className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-gold">
              Symbolism
            </h4>

            <p className="font-serif italic leading-8 text-foreground-muted">
              {sequence.ritual.symbolism}
            </p>
          </div>
        </div>
      </section>

      {/* Sequence navigation */}
      <SequenceNavigation
        sequences={sequences}
        currentSequenceId={sequence.id}
        onNavigate={onNavigate}
      />
    </article>
  );
}
