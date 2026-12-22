"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { socials } from "@/components/socials";
import Faq from "@/components/Faq";

export default function ContactPage() {
  return (
    <Suspense fallback={null}>
      <ContactInner />
    </Suspense>
  );
}

const REASONS = ["GENERAL", "OL MASTERY", "COACHING", "CONSULTING", "PRESS"] as const;

function ContactInner() {
  const params = useSearchParams();
  const projectContext = params.get("project");
  const defaultReason =
    projectContext &&
    REASONS.includes(projectContext.toUpperCase() as (typeof REASONS)[number])
      ? projectContext.toUpperCase()
      : "GENERAL";
  const [sent, setSent] = useState(false);

  // Opens the visitor's own email app with the message filled in, so nothing
  // depends on a mail service being set up on the server.
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = `${data.get("reason")} from ${data.get("name")}`;
    const body = `${data.get("message")}\n\n${data.get("name")}\n${data.get("email")}`;
    window.location.href = `mailto:hello@nateisles.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <main className="relative min-h-screen flex items-center justify-center px-6 py-32">
      <div className="w-full max-w-xl">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-black text-bone text-6xl md:text-8xl tracking-[0.06em] text-center"
        >
          Write me
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: 1.2,
            delay: 0.3,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="mt-6 text-bone/75 text-center text-base"
        >
          Questions about OL Mastery, coaching, press, or the line.
        </motion.p>

        <AnimatePresence mode="wait">
          {!sent ? (
            <motion.form
              key="form"
              onSubmit={onSubmit}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{
                duration: 0.8,
                delay: 0.4,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-16 space-y-10"
            >
              {projectContext && (
                <p className="text-ember font-mono text-xs tracking-[0.3em]">
                  RE: {projectContext.toUpperCase()} INQUIRY
                </p>
              )}

              <ReasonField defaultValue={defaultReason} />

              <Field name="name" type="text" placeholder="NAME" required />
              <Field name="email" type="email" placeholder="EMAIL" required />
              <FieldArea
                name="message"
                placeholder="WHAT'S THIS ABOUT?"
                required
              />

              <div className="flex justify-center pt-4">
                <button
                  type="submit"
                  className="bg-ember px-7 py-4 font-display text-xl font-bold leading-none text-obsidian hover:bg-ember-light"
                >
                  Open in my email
                </button>
              </div>
            </motion.form>
          ) : (
            <motion.div
              key="sent"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="mt-20 flex flex-col items-center gap-8"
            >
              <div className="relative w-24 h-24 rounded-full overflow-hidden border border-ember/30">
                <img
                  src="/me/portrait-editorial.jpg"
                  alt="Nate Isles"
                  className="absolute inset-0 w-full h-full object-cover"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).style.display =
                      "none";
                  }}
                />
              </div>
              <p className="text-center font-display font-black text-bone text-2xl md:text-3xl tracking-[0.04em]">
                Your email app should be open. Hit send there.
                <span className="mt-3 block text-base text-ember">
                  Nothing opened? Write to hello@nateisles.com.
                </span>
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          <a
            href="mailto:hello@nateisles.com"
            className="block border border-bone/10 hover:border-ember p-6 transition-colors duration-500 group"
          >
            <p className="text-ember font-mono text-sm mb-3">
              Email me
            </p>
            <p className="font-display font-black text-bone text-lg tracking-[0.02em]">
              hello@nateisles.com
            </p>
            <p className="mt-2 text-bone/60 text-xs">
              Read every email. Reply within 48h.
            </p>
          </a>
          <a
            href="https://cal.com/nateisles"
            target="_blank"
            rel="noopener noreferrer"
            className="block border border-bone/10 hover:border-ember p-6 transition-colors duration-500 group"
          >
            <p className="text-ember font-mono text-sm mb-3">
              Book a call
            </p>
            <p className="font-display font-black text-bone text-lg tracking-[0.02em]">
              15 min on Cal.com
            </p>
            <p className="mt-2 text-bone/60 text-xs">
              For press and consulting.
            </p>
          </a>
        </div>

        <div className="mt-24 pt-16 border-t border-bone/5">
          <p className="text-ember font-mono text-sm mb-6 text-center">
            Common questions
          </p>
          <Faq />
        </div>

        <div className="mt-20 pt-12 border-t border-bone/5 text-center">
          <p className="text-ember font-mono text-sm mb-6">
            Elsewhere
          </p>
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-3 max-w-2xl mx-auto">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-bone/60 hover:text-ember transition-colors duration-500"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}

function ReasonField({ defaultValue }: { defaultValue: string }) {
  return (
    <div className="relative">
      <label className="block text-steel font-mono text-sm mb-3">
        Reason
      </label>
      <select
        name="reason"
        defaultValue={defaultValue}
        className="w-full bg-transparent border-b border-bone/30 focus:border-ember py-4 text-bone outline-none transition-colors duration-500 [&>option]:bg-obsidian"
      >
        {REASONS.map((r) => (
          <option key={r} value={r}>
            {r}
          </option>
        ))}
      </select>
    </div>
  );
}

function Field({
  name,
  type,
  placeholder,
  required,
}: {
  name: string;
  type: string;
  placeholder: string;
  required?: boolean;
}) {
  return (
    <div className="relative">
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full bg-transparent border-b border-bone/30 focus:border-ember py-4 text-bone outline-none transition-colors duration-500"
      />
    </div>
  );
}

function FieldArea({
  name,
  placeholder,
  required,
}: {
  name: string;
  placeholder: string;
  required?: boolean;
}) {
  return (
    <textarea
      name={name}
      placeholder={placeholder}
      required={required}
      rows={4}
      className="w-full bg-transparent border-b border-bone/30 focus:border-ember py-4 text-bone outline-none transition-colors duration-500 resize-none"
    />
  );
}
