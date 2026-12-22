import Link from "next/link";
import { socials } from "./socials";

// Kept online, but off the front page. This site is about offensive line now.
const other = [
  { href: "/consulting", label: "Consulting" },
  { href: "/films", label: "Films" },
  { href: "/music", label: "Music" },
  { href: "/tools", label: "Tools" },
];

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/15 px-5 py-12 md:px-10">
      <div className="mx-auto grid max-w-[1240px] gap-10 md:grid-cols-[1fr_auto_auto] md:gap-16">
        <div>
          <Link href="/" className="font-display text-3xl font-bold leading-none text-white">
            Nate Isles
          </Link>
          <p className="mt-3 text-steel">Offensive line, taught by somebody who played it.</p>
          <p className="mt-6 text-steel">© 2026 Nate Isles</p>
        </div>
        <nav aria-label="Social">
          <ul className="space-y-2">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-bone/85 hover:text-ember">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Other work">
          <p className="mb-2 text-steel">Other work</p>
          <ul className="space-y-2">
            {other.map((s) => (
              <li key={s.href}>
                <Link href={s.href} className="text-bone/85 hover:text-ember">
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
