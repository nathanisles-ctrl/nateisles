"use client";

import { useRef, useState } from "react";
import { phases, YOUTUBE } from "@/components/lessons";

// Five phases, five linemen. Column edges of each man in /ol/line.jpg, in %.
const EDGES = [0, 25, 42.5, 59, 77, 100];

export default function TheLine() {
  const [on, setOn] = useState(1);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const phase = phases[on];

  const onKey = (e: React.KeyboardEvent) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (on + step + phases.length) % phases.length;
    setOn(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="lessons" className="scroll-mt-20">
      <div role="tablist" aria-label="Course phases" onKeyDown={onKey} className="relative">
        <div className="relative aspect-[16/9] max-h-[86vh] w-full overflow-hidden bg-storm">
          <img
            src="/ol/line.jpg"
            alt="Five offensive linemen standing side by side, helmets in hand"
            className="absolute inset-0 h-full w-full object-cover object-bottom grayscale brightness-[0.5] contrast-[1.1]"
          />
          {/* the man whose phase is open is the only one in color */}
          <img
            src="/ol/line.jpg"
            alt=""
            aria-hidden
            className="absolute inset-0 h-full w-full object-cover object-bottom brightness-110"
            style={{
              clipPath: `inset(0 ${100 - EDGES[on + 1]}% 0 ${EDGES[on]}%)`,
              transition: "clip-path 0.45s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-obsidian to-transparent" />
        </div>
        <div className="absolute inset-0">
          {phases.map((p, i) => (
            <button
              key={p.name}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              id={`tab-${i}`}
              role="tab"
              aria-selected={on === i}
              aria-controls="phase-panel"
              tabIndex={on === i ? 0 : -1}
              onClick={() => setOn(i)}
              style={{ left: `${EDGES[i]}%`, width: `${EDGES[i + 1] - EDGES[i]}%` }}
              className="absolute inset-y-0 flex items-end justify-center pb-2 md:pb-6 focus-visible:-outline-offset-4"
            >
              <span
                className={`border-b-2 md:border-b-4 pb-1 font-display text-[15px] leading-none font-semibold sm:text-2xl lg:text-4xl ${
                  on === i ? "border-ember text-white" : "border-transparent text-bone/75 hover:text-white"
                }`}
              >
                {p.short}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div
        id="phase-panel"
        role="tabpanel"
        aria-labelledby={`tab-${on}`}
        className="mx-auto grid max-w-[1240px] gap-8 px-5 py-14 md:grid-cols-[1fr_1.7fr] md:gap-16 md:px-10 md:py-20"
      >
        <div>
          <h2 className="font-display text-4xl font-bold leading-[1] text-white md:text-6xl">{phase.name}</h2>
          <p className="mt-4 max-w-[32ch] text-lg text-steel">{phase.who}</p>
        </div>
        <ul className="border-t border-white/15">
          {phase.lessons.map((l) => (
            <li key={l.n} className="grid grid-cols-[3rem_1fr] gap-x-3 border-b border-white/15 py-5 md:grid-cols-[4rem_1fr_auto]">
              <span className="font-display text-2xl font-semibold leading-tight text-steel">{l.n}</span>
              <div>
                <h3 className="font-display text-2xl font-semibold leading-tight text-white">{l.title}</h3>
                <p className="mt-1 text-steel">{l.about}</p>
              </div>
              <div className="col-start-2 mt-2 md:col-start-3 md:mt-1">
                {l.live ? (
                  <a
                    href={YOUTUBE}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-ember underline underline-offset-4 hover:text-ember-light"
                  >
                    Live now
                  </a>
                ) : (
                  <span className="text-steel">In production</span>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
