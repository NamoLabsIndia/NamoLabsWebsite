import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
        spartan: ["var(--font-display)", "system-ui", "sans-serif"],
      },
      colors: {
        // Brand red sampled from the supplied Rebellion logo.
        accent: "#FC0A01",
        "accent-hover": "#D90800",
        "accent-light": "#FFF0F0",
        ink: {
          950: "#0B0B0B",
          900: "#121212",
          850: "#171717",
          800: "#1C1C1C",
          700: "#262626",
          600: "#333333",
        },
        mist: "#C7CDD1",
        haze: "#E7E4EC",
        // Marketing site palette (sampled from the layout reference).
        rb: { DEFAULT: "#E7553D", deep: "#D2452E" },
        paper: "#FAF8F4",
        char: { DEFAULT: "#262828", 900: "#1B1C1C", 700: "#3A3C3C" },
        concrete: "#CFCFCF",
        // Legacy tokens still used by the internal admin and task pages.
        "namo-black": "#0A0A0A",
        "namo-gray": "#F8F5F5",
        "namo-faint": "#FDFBFB",
        "rebellion-black": "#0A0A0A",
      },
      letterSpacing: {
        crush: "-0.045em",
      },
      transitionTimingFunction: {
        expo: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      keyframes: {
        rise: {
          "0%": { transform: "translateY(110%)" },
          "100%": { transform: "translateY(0)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        marquee: "marquee 40s linear infinite",
        "marquee-slow": "marquee 70s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
