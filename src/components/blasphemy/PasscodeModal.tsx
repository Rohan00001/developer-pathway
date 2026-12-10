
"use client";

import { FormEvent, useState } from "react";
import { Eye, EyeOff, LockKeyhole, X } from "lucide-react";

interface PasscodeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export default function PasscodeModal({
  isOpen,
  onClose,
  onSuccess,
}: PasscodeModalProps) {
  const [passcode, setPasscode] = useState("");
  const [showPasscode, setShowPasscode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/pathway/unlock", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ passcode }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Access denied.");
        return;
      }

      setPasscode("");
      onSuccess();
    } catch {
      setError("Unable to connect. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-5 py-8 backdrop-blur-md"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !loading) {
          onClose();
        }
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="passcode-title"
        className="relative w-full max-w-md overflow-hidden rounded-xl border border-gold/40 bg-[#171820] p-7 shadow-[0_0_80px_rgba(198,161,91,0.12)] sm:p-10"
      >
        {/* Decorative glow */}
        <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-gold/10 blur-[80px]" />

        <button
          type="button"
          onClick={onClose}
          disabled={loading}
          aria-label="Close passcode dialog"
          className="absolute right-5 top-5 text-foreground-subtle transition hover:text-gold-light disabled:opacity-40"
        >
          <X size={20} />
        </button>

        <div className="relative flex flex-col items-center text-center">
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-gold/40 bg-gold/5">
            <LockKeyhole
              className="text-gold-light"
              size={28}
              strokeWidth={1.2}
            />
          </div>

          <p className="font-mono text-[9px] tracking-[0.35em] text-gold/70">
            RESTRICTED DIVINE KNOWLEDGE
          </p>

          <h2
            id="passcode-title"
            className="mt-4 font-display text-2xl tracking-wider text-parchment"
          >
            The Sealed Archive
          </h2>

          <div className="my-5 h-px w-28 bg-gradient-to-r from-transparent via-gold to-transparent" />

          <p className="max-w-xs font-serif text-base leading-relaxed text-foreground-muted">
            Only those who possess the correct key may enter the Pathway of
            Divine Creation.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 w-full">
            <label
              htmlFor="pathway-passcode"
              className="mb-3 block text-left font-mono text-[10px] tracking-[0.2em] text-gold/80"
            >
              ENTER THE PASSCODE
            </label>

            <div className="relative">
              <input
                id="pathway-passcode"
                type={showPasscode ? "text" : "password"}
                value={passcode}
                onChange={(event) => {
                  setPasscode(event.target.value);
                  setError("");
                }}
                placeholder="Whisper the name..."
                autoComplete="off"
                autoFocus
                maxLength={128}
                required
                disabled={loading}
                className="h-12 w-full rounded-md border border-gold/30 bg-black/30 px-4 pr-12 font-serif text-lg tracking-widest text-parchment outline-none transition placeholder:text-foreground-subtle/60 focus:border-gold focus:ring-1 focus:ring-gold/30 disabled:opacity-50"
              />

              <button
                type="button"
                onClick={() => setShowPasscode((current) => !current)}
                aria-label={showPasscode ? "Hide passcode" : "Show passcode"}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-foreground-subtle hover:text-gold-light"
              >
                {showPasscode ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {error && (
              <p role="alert" className="mt-3 text-left text-sm text-red-300">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading || !passcode.trim()}
              className="mt-6 flex h-12 w-full items-center justify-center rounded-md border border-gold/60 bg-gold/10 font-display text-xs tracking-[0.25em] text-gold-light transition hover:bg-gold/20 hover:shadow-[0_0_25px_rgba(198,161,91,0.12)] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "VERIFYING..." : "UNSEAL THE ARCHIVE"}
            </button>
          </form>

          <p className="mt-7 font-mono text-[9px] tracking-widest text-foreground-subtle">
            KNOWLEDGE IS NOT MEANT FOR ALL
          </p>
        </div>
      </section>
    </div>
  );
}
