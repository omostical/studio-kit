import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * tailwind-merge only knows Tailwind's default scales. Without this config it treats Studio Kit token classes
 * (`px-gap-5`, `rounded-control-md`, `shadow-focus-base`, `type-label-small` …) as unknown, keeps both sides of a
 * conflict, and the one later in the CSS wins — so a `className` override silently does nothing.
 * The patterns follow the token namespaces in src/styles/generated/theme.css.
 */
const twMerge = extendTailwindMerge<"typography">({
  extend: {
    theme: {
      spacing: [(v: string) => /^(gap|size|control|forms)-[a-z0-9]+$/.test(v)],
      radius: [(v: string) => /^(container|control)-[a-z]+$/.test(v)],
      shadow: [(v: string) => /^(elevation|controls|forms|focus)-[a-z]+$/.test(v) || v === "md-strong" || v === "default"],
      text: [(v: string) => /^\d+$/.test(v)],
      leading: [(v: string) => /^\d+$/.test(v)],
      tracking: [(v: string) => /^(tight|wide)-\d+$/.test(v)],
      font: [(v: string) => /^(body|display|code)$/.test(v)],
    },
    classGroups: {
      // The `type-*` text styles set size, line height, weight, tracking and family together.
      typography: [{ type: [(v: string) => /^(title|subtitle|body|label|caption|number)(-strong)?-[a-z]+$/.test(v)] }],
    },
    conflictingClassGroups: {
      typography: ["font-size", "leading", "font-weight", "tracking", "font-family"],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
