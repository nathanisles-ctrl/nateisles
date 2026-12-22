// The whole course lives here. When a lesson goes up on Skool,
// add `live: true` to it and the site updates everywhere.

export const SKOOL = "https://www.skool.com/ol-mastery-7183";
export const PRICE = "$5 a month";

export type Lesson = { n: string; title: string; about: string; live?: boolean };
export type Phase = { name: string; short: string; who: string; lessons: Lesson[] };

export const phases: Phase[] = [
  {
    name: "Pre-draft",
    short: "Pre-draft",
    who: "Last college season, or training for a pro day.",
    lessons: [
      { n: "1.1", title: "How pro evaluators watch your tape", about: "What they look at first, and what they skip." },
      { n: "1.2", title: "Pro day and combine prep", about: "The drills that grade a lineman, and how to train them." },
      { n: "1.3", title: "Your pro profile: scheme fit", about: "Know what kind of lineman you are before they ask." },
      { n: "1.4", title: "Off-season training without a facility", about: "Building your own week when nobody is checking." },
    ],
  },
  {
    name: "First training camp",
    short: "First camp",
    who: "Rookies, undrafted guys, first pro camp.",
    lessons: [
      { n: "2.1", title: "Learning a new playbook fast", about: "Turning their words into football you already know.", live: true },
      { n: "2.2", title: "Pass set and hands at pro speed", about: "What changes when he already knows your set." },
      { n: "2.3", title: "Practice squad and the roster bubble", about: "Reading where you stand without losing your head." },
      { n: "2.4", title: "Recovery and load management", about: "Getting to December with legs left." },
    ],
  },
  {
    name: "Making and keeping the roster",
    short: "The roster",
    who: "Fighting for a job, years one to three.",
    lessons: [
      { n: "3.1", title: "Film study method", about: "Grade yourself before the building does." },
      { n: "3.2", title: "Stunts, disguises and eye discipline", about: "Passing off games when everybody is moving." },
      { n: "3.3", title: "Getting cut, traded or squadded", about: "What to do the week after." },
      { n: "3.4", title: "Agents and the off-season market", about: "The questions to ask before you sign." },
    ],
  },
  {
    name: "Year two and beyond",
    short: "Year 2+",
    who: "You made it. Now stay.",
    lessons: [
      { n: "4.1", title: "Injury prevention and body maintenance", about: "Sore or hurt, and what to do about each." },
      { n: "4.2", title: "Being a vet in the room", about: "Be the guy who translated it for you." },
      { n: "4.3", title: "What earns a second contract", about: "The football side of getting kept." },
    ],
  },
  {
    name: "Body and performance",
    short: "The body",
    who: "Any level, any time of year.",
    lessons: [
      { n: "B.1", title: "Mobility for linemen", about: "Hips, ankles and shoulders, for a loaded stance." },
      { n: "B.2", title: "Isolation work that shows up in a block", about: "Anchor, punch, mirror, pull." },
      { n: "B.3", title: "Off-season nutrition", about: "Weight that moves, not weight that rides along." },
      { n: "B.4", title: "In-season nutrition", about: "Feeding yourself without a chef down the hall." },
    ],
  },
];

export const totalLessons = phases.reduce((n, p) => n + p.lessons.length, 0);
