
"use client";

import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Sparkles } from "lucide-react";

import BlasphemyCard from "@/components/blasphemy/BlasphemyCard";
import PasscodeModal from "@/components/blasphemy/PasscodeModal";

export default function Home() {
  const router = useRouter();
  const [isPasscodeOpen, setIsPasscodeOpen] = useState(false);

  function handleSuccess() {
    router.push("/pathway/developer");
  }

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-20">

      {/* =====================================
          GEMINI GENERATED BACKGROUND
      ====================================== */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        <Image
          src="/images/developer/background.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-35"
        />

        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-[#111218]/65" />

        {/* Central atmospheric glow */}
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/[0.06] blur-[120px]" />

        {/* Vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_15%,#111218_90%)]" />

        {/* Sacred geometry */}
        <div className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/[0.08]" />

        <div className="absolute left-1/2 top-1/2 h-[900px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/[0.05]" />

        <div className="absolute left-1/2 top-1/2 h-[1100px] w-[1100px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/[0.03]" />

      </div>

      {/* =====================================
          MAIN CONTENT
      ====================================== */}

      <section className="relative z-10 flex w-full max-w-4xl flex-col items-center text-center">

        {/* Pathway emblem */}

        <div className="relative mb-8 h-20 w-20 animate-gentle-glow">
          <Image
            src="/images/developer/pathway-emblem.webp"
            alt="The Developer pathway emblem"
            fill
            priority
            sizes="80px"
            className="object-contain drop-shadow-[0_0_18px_rgba(198,161,91,0.4)]"
          />
        </div>

        {/* Eyebrow */}

        <div className="mb-8 flex items-center gap-3">

          <Sparkles className="h-4 w-4 text-gold" />

          <p className="font-mono text-[10px] tracking-[0.4em] text-gold/70 sm:text-xs">
            A NEW PATHWAY HAS BEEN DISCOVERED
          </p>

          <Sparkles className="h-4 w-4 text-gold" />

        </div>

        {/* Main title */}

        <h1 className="font-display text-4xl font-medium tracking-[0.12em] text-parchment sm:text-6xl">
          THE DEVELOPER
        </h1>

        {/* Ornamental divider */}

        <div className="my-6 h-px w-40 bg-gradient-to-r from-transparent via-gold to-transparent" />

        {/* Description */}

        <p className="max-w-xl font-serif text-lg italic leading-relaxed text-foreground-muted sm:text-xl">
          The Pathway of Divine Creation.
          <br />
          Where every instruction becomes a possibility,
          and every possibility becomes a world.
        </p>

        {/* Blasphemy Card */}

        <div className="mt-20">
          <BlasphemyCard
            onClick={() => setIsPasscodeOpen(true)}
          />
        </div>

        {/* Footer */}

        <div className="mt-24 space-y-3">

          <p className="font-mono text-[9px] tracking-[0.3em] text-foreground-subtle">
            BEYOND THE BOUNDARIES OF CREATION
          </p>

          <p className="font-display text-[10px] tracking-[0.2em] text-gold/50">
            THE FIRST BLUEPRINT AWAITS
          </p>

        </div>

      </section>

      {/* =====================================
          PASSCODE MODAL
      ====================================== */}

      <PasscodeModal
        isOpen={isPasscodeOpen}
        onClose={() => setIsPasscodeOpen(false)}
        onSuccess={handleSuccess}
      />

    </main>
  );
}
