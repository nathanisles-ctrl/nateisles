"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const faqs: { q: string; a: string }[] = [
  {
    q: "Who is OL Mastery for?",
    a: "College linemen trying to go pro, rookies and early pros. High school linemen can use a lot of it too, especially the technique and body lessons.",
  },
  {
    q: "What do I get for $5 a month?",
    a: "Every lesson as it goes up, Film Review where I look at your reps, and the community. Lesson 2.1 is live now and the rest are in production.",
  },
  {
    q: "Will you look at my film?",
    a: "Yes, inside OL Mastery. Post three to five reps in Film Review. I don't break down film over email.",
  },
  {
    q: "Do you still take consulting work?",
    a: "Yes. The Consulting page is linked at the bottom of the site. Email me with the problem you want solved.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="border-t border-bone/5">
      {faqs.map((f, i) => {
        const expanded = open === i;
        return (
          <div key={i} className="border-b border-bone/5">
            <button
              onClick={() => setOpen(expanded ? null : i)}
              className="w-full flex items-center justify-between gap-6 py-5 text-left"
            >
              <span className="font-display font-black text-bone text-lg md:text-xl tracking-[0.02em]">
                {f.q}
              </span>
              <span
                className={`shrink-0 text-ember text-xl transition-transform duration-500 ${
                  expanded ? "rotate-45" : ""
                }`}
              >
                +
              </span>
            </button>
            <AnimatePresence initial={false}>
              {expanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <p className="pb-6 pr-10 text-bone/75 text-sm md:text-base leading-relaxed">
                    {f.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
