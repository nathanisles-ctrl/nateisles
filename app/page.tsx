import TheLine from "@/components/TheLine";
import { YOUTUBE, totalLessons } from "@/components/lessons";

const stops = [
  { img: "/ol/seattle.jpg", alt: "Nate Isles in his Seattle Seahawks helmet and number 69 jersey", team: "Seattle Seahawks", when: "2014, NFL", note: "Undrafted, no agent. Practice squad, and a trip to the Super Bowl." },
  { img: "/ol/arizona.jpg", alt: "Nate Isles in a stance for the Arizona Cardinals, number 75", team: "Arizona Cardinals", when: "2015, NFL camp", note: "New team, new playbook, learned from zero." },
  { img: "/ol/bc.jpg", alt: "Nate Isles in his BC Lions headshot", team: "Montreal and BC", when: "2016 to 2017, CFL", note: "A bigger field and a whole new set of words." },
  { img: "/ol/columbus.jpg", alt: "Nate Isles in his Columbus number 75 jersey", team: "Columbus", when: "2018 to 2019, arena", note: "Lions, then Destroyers." },
];

const join =
  "inline-block bg-ember px-7 py-4 font-display text-xl font-bold leading-none text-obsidian hover:bg-ember-light";

export default function Home() {
  return (
    <main>
      <section className="mx-auto max-w-[1240px] px-5 pb-10 pt-32 md:px-10 md:pb-14 md:pt-40">
        <h1 className="max-w-[13ch] font-display text-[4rem] font-bold leading-[0.88] text-white sm:text-[6.5rem] lg:text-[9rem]">
          What coaches forget to teach.
        </h1>
        <div className="mt-10 grid items-end gap-8 md:grid-cols-[1fr_auto]">
          <p className="max-w-[54ch] text-lg leading-relaxed text-bone/85 md:text-xl">
            OL Mastery is the college-to-pro playbook for offensive linemen. {totalLessons} lessons from Nate Isles, who
            played six pro seasons in the NFL, CFL and AFL.
          </p>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
            <a href={YOUTUBE} target="_blank" rel="noopener noreferrer" className={join}>
              Watch free on YouTube
            </a>
            <a href="#watch" className="text-lg font-semibold text-white underline underline-offset-[6px] hover:text-ember-light">
              Watch a sample
            </a>
          </div>
        </div>
      </section>

      <TheLine />

      <section id="watch" className="scroll-mt-20 bg-storm/40">
        <div className="mx-auto grid max-w-[1240px] items-center gap-10 px-5 py-16 md:grid-cols-[minmax(0,380px)_1fr] md:gap-20 md:px-10 md:py-24">
          <video
            controls
            playsInline
            preload="none"
            poster="/ol/sample-cold-call.jpg"
            className="aspect-[9/16] w-full max-w-[380px] bg-black"
          >
            <source src="/ol/sample-cold-call.mp4" type="video/mp4" />
          </video>
          <div>
            <h2 className="max-w-[18ch] font-display text-4xl font-bold leading-[0.95] text-white md:text-6xl">
              Install meeting. Out of nowhere, coach calls my name.
            </h2>
            <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-bone/85">
              This is 29 seconds of lesson 2.1, about learning a pro playbook when every word in it is new. The full
              lesson gives you four steps to use on your next install.
            </p>
            <p className="mt-4 max-w-[56ch] text-steel">
              Lesson videos use an AI version of me and my voice. The stories and the coaching are mine.
            </p>
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-[1240px] scroll-mt-20 px-5 py-16 md:px-10 md:py-28">
        <div className="grid gap-6 md:grid-cols-[1fr_1fr] md:gap-16">
          <h2 className="max-w-[12ch] font-display text-5xl font-bold leading-[0.92] text-white md:text-7xl">
            Everything in here, I lived first.
          </h2>
          <div className="max-w-[56ch] space-y-4 self-end text-lg leading-relaxed text-bone/85">
            <p>
              I&apos;m Nate Isles. I came out of North Carolina A&amp;T, and 31 NFL teams showed up to my pro day. I
              made it to Seattle undrafted.
            </p>
            <p>
              Nobody handed me a guide for what came next. How to learn a playbook in days. How to read where you
              stand. What to do the week you get cut. So I made one.
            </p>
          </div>
        </div>
        <ol className="mt-14 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
          {stops.map((s) => (
            <li key={s.team}>
              <img src={s.img} alt={s.alt} loading="lazy" className="aspect-[4/5] w-full object-cover grayscale-[0.35]" />
              <h3 className="mt-4 font-display text-2xl font-semibold leading-tight text-white">{s.team}</h3>
              <p className="text-steel">{s.when}</p>
              <p className="mt-2 text-bone/85">{s.note}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="relative overflow-hidden bg-black">
        <img
          src="/ol/nate.jpg"
          alt=""
          className="absolute inset-y-0 right-0 h-full w-full object-cover object-top opacity-35 md:w-[70%] md:opacity-100 md:[mask-image:linear-gradient(to_right,transparent,#000_45%)]"
        />
        <div className="relative mx-auto max-w-[1240px] px-5 py-20 md:px-10 md:py-32">
          <h2 className="max-w-[11ch] font-display text-6xl font-bold leading-[0.9] text-white md:text-8xl">
            Join the Trench Family.
          </h2>
          <ul className="mt-8 max-w-[42ch] space-y-3 text-lg text-bone">
            <li>Every lesson free on YouTube as it goes up. Lesson 2.1 is live.</li>
            <li>Film Review: post your reps in the YouTube comments and I&apos;ll tell you what I see.</li>
            <li>Ask a Vet, for the questions you don&apos;t want to ask your coach.</li>
          </ul>
          <a href={YOUTUBE} target="_blank" rel="noopener noreferrer" className={`${join} mt-10`}>
            Watch free on YouTube
          </a>
          <p className="mt-10 font-display text-3xl font-semibold text-ember">Stay square, nobody gets there.</p>
        </div>
      </section>
    </main>
  );
}
