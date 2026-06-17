export const accessibilityThemes = [
  { value: "light", label: "Claro" },
  { value: "dark", label: "Escuro" },
  { value: "protanopia", label: "Protanopia" },
  { value: "deuteranopia", label: "Deuteranopia" },
  { value: "tritanopia", label: "Tritanopia" },
  { value: "achromatopsia", label: "Acromatopsia" }
];

export const themeStyles = {
  light: {
    page: "bg-zinc-100 text-zinc-900",
    header: "bg-white border-zinc-300",
    panel: "bg-white text-zinc-900",
    subtlePanel: "bg-zinc-100 text-zinc-800",
    muted: "text-zinc-600",
    border: "border-zinc-300",
    button: "bg-zinc-200 text-zinc-900"
  },
  dark: {
    page: "bg-zinc-950 text-zinc-100",
    header: "bg-zinc-900 border-zinc-800",
    panel: "bg-zinc-800 text-zinc-100",
    subtlePanel: "bg-zinc-900 text-zinc-200",
    muted: "text-zinc-400",
    border: "border-zinc-800",
    button: "bg-zinc-800 text-zinc-100"
  },
  protanopia: {
    page: "bg-slate-950 text-slate-100",
    header: "bg-slate-900 border-slate-700",
    panel: "bg-slate-800 text-slate-100",
    subtlePanel: "bg-slate-900 text-slate-200",
    muted: "text-slate-300",
    border: "border-slate-700",
    button: "bg-blue-700 text-white"
  },
  deuteranopia: {
    page: "bg-neutral-950 text-neutral-100",
    header: "bg-neutral-900 border-neutral-700",
    panel: "bg-neutral-800 text-neutral-100",
    subtlePanel: "bg-neutral-900 text-neutral-200",
    muted: "text-neutral-300",
    border: "border-neutral-700",
    button: "bg-blue-700 text-white"
  },
  tritanopia: {
    page: "bg-stone-950 text-stone-100",
    header: "bg-stone-900 border-stone-700",
    panel: "bg-stone-800 text-stone-100",
    subtlePanel: "bg-stone-900 text-stone-200",
    muted: "text-stone-300",
    border: "border-stone-700",
    button: "bg-emerald-700 text-white"
  },
  achromatopsia: {
    page: "bg-black text-white",
    header: "bg-neutral-950 border-neutral-600",
    panel: "bg-neutral-900 text-white",
    subtlePanel: "bg-neutral-950 text-neutral-100",
    muted: "text-neutral-300",
    border: "border-neutral-600",
    button: "bg-white text-black"
  }
};
