import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        bg2: "var(--bg2)",
        bg3: "var(--bg3)",
        surface: "var(--surface)",
        surface2: "var(--surface2)",
        border: "var(--border)",
        border2: "var(--border2)",
        accent: "var(--accent)",
        accent2: "var(--accent2)",
        green: "var(--green)",
        "green-d": "var(--green-d)",
        "green-b": "var(--green-b)",
        amber: "var(--amber)",
        "amber-d": "var(--amber-d)",
        red: "var(--red)",
        "red-d": "var(--red-d)",
        teal: "var(--teal)",
        "teal-d": "var(--teal-d)",
        muted: "var(--muted)",
        text: "var(--text)",
        text2: "var(--text2)",
        text3: "var(--text3)",
        white: "var(--white)",
      },
    },
  },
  plugins: [],
};
export default config;
