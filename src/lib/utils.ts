import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Teach tailwind-merge Studio Kit's token names, so a className override replaces the component's own class
// (`rounded-control-full` beats `rounded-control-lg`) instead of both landing in the DOM and CSS order deciding.
// The patterns follow the token namespaces in src/styles/generated/theme.css.
const isSpacingToken = (v: string) => /^(gap|size|forms|control)-[a-z0-9]+$/.test(v);
const isRadiusToken = (v: string) => /^(control|container)-[a-z]+$/.test(v);
// Colour tokens: bg-/text-/border- classes are named after the token (bg-fill-brand → value "fill-brand"),
// other utilities take the full name (outline-border-brand → value "border-brand").
const isColorToken = (v: string) =>
  /^((bg|text|border|shadow)-[a-z0-9-]+|canvas|scrim|body|primary|secondary|default|strong|subtle|(category|control|field|fill|status|surface|brand|danger|success|inverse|on)(-[a-z0-9-]+)?)$/.test(
    v
  );
const isShadowToken = (v: string) => /^((elevation|focus|forms|controls)-[a-z]+|default|md-strong)$/.test(v);
const isNumericScale = (v: string) => /^\d+$/.test(v); // text-250 … text-1800, leading-250 …
const isTrackingToken = (v: string) => /^(tight|wide)-\d+$/.test(v);
const isFontToken = (v: string) => /^(body|display|code)$/.test(v);

const twMerge = extendTailwindMerge<"text-style">({
  extend: {
    theme: {
      spacing: [isSpacingToken],
      radius: [isRadiusToken],
      color: [isColorToken],
      shadow: [isShadowToken],
      text: [isNumericScale],
      leading: [isNumericScale],
      tracking: [isTrackingToken],
      font: [isFontToken],
    },
    // Text styles (type-label-strong-small …) set font, size, line height and tracking together: one group,
    // and a later text style replaces any of those set on their own.
    classGroups: { "text-style": [{ type: [() => true] }] },
    conflictingClassGroups: {
      "text-style": ["font-size", "leading", "font-weight", "tracking", "font-family"],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
