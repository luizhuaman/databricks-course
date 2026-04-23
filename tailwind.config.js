/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
  // Dynamic classes for module colors — must be safelisted or Tailwind purges them
  safelist: [
    {
      pattern:
        /(bg|text|border)-(emerald|amber|cyan|rose|violet|fuchsia|blue|orange|stone|amber)-(400|500|600)(\/\d+)?/,
    },
    "bg-emerald-500/10", "bg-emerald-500/5",
    "bg-amber-500/10", "bg-amber-500/5",
    "bg-cyan-500/10", "bg-cyan-500/5",
    "bg-rose-500/10", "bg-rose-500/5",
    "bg-violet-500/10", "bg-violet-500/5",
    "bg-fuchsia-500/10", "bg-fuchsia-500/5",
    "bg-blue-500/10", "bg-blue-500/5",
    "bg-orange-500/10", "bg-orange-500/5",
    "border-emerald-500/30", "border-emerald-500/40",
    "border-amber-500/30", "border-amber-500/40",
    "border-cyan-500/30", "border-cyan-500/40",
    "border-rose-500/30", "border-rose-500/40",
    "border-violet-500/30", "border-violet-500/40",
    "border-fuchsia-500/30", "border-fuchsia-500/40",
    "border-blue-500/30", "border-blue-500/40",
    "border-orange-500/30", "border-orange-500/40",
    "bg-emerald-500", "bg-amber-500", "bg-cyan-500", "bg-rose-500",
    "bg-violet-500", "bg-fuchsia-500", "bg-blue-500", "bg-orange-500",
    "text-emerald-400", "text-amber-400", "text-cyan-400", "text-rose-400",
    "text-violet-400", "text-fuchsia-400", "text-blue-400", "text-orange-400",
  ],
};
