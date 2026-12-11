import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  // The folder is styled by the hand-written CSS in styles/, so Tailwind's reset is off.
  corePlugins: { preflight: false },
  theme: { extend: {} },
  plugins: []
};

export default config;