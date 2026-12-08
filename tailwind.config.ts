import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { ivory:"#F8EEE0", champagne:"#EEE0CC", warm:"#FFFAF2", espresso:"#3A2415", taupe:"#7A6450", gold:"#A87A3D", brown:"#6B4526", line:"#E3D3BD" },
    fontFamily: { serif:["var(--font-serif)","serif"], sans:["var(--font-sans)","sans-serif"] },
  } },
  plugins: [],
} satisfies Config;
