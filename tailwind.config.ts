import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#0A0A0A",
        "obsidian-warm": "#0A0A0A",
        "obsidian-deep": "#08080A",
        bone: "#ECEDF0",
        ember: "#AC74F0",
        "ember-light": "#C39AF6",
        "ember-deep": "#5E3A94",
        storm: "#3A3E47",
        steel: "#9A9FA9",
      },
      fontFamily: {
        display: ['"Barlow Condensed"', '"Arial Narrow"', "sans-serif"],
        body: ["Barlow", "Arial", "sans-serif"],
        mono: ["Barlow", "Arial", "sans-serif"],
      },
      transitionTimingFunction: {
        cinematic: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
