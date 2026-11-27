import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Teach tailwind-merge Studio Kit's token names, so a className override replaces the component's own class
// (`rounded-control-full` beats `rounded-control-lg`) instead of both landing in the DOM and CSS order deciding.
const isSpacingToken = (v: string) => /^(gap|size|forms|control)-[a-z0-9]+$/.test(v);
const isRadiusToken = (v: string) => /^(control|container)-[a-z]+$/.test(v);
const isColorToken = (v: string) => /^(static|dynamic|semantic|non-semantic|colors)-[a-z0-9-]+$/.test(v);
const isShadowToken = (v: string) => /^((elevation|focus|forms|controls)-[a-z]+|default)$/.test(v);

const twMerge = extendTailwindMerge<"text-style">({
  extend: {
    theme: {
      spacing: [isSpacingToken],
      radius: [isRadiusToken],
      color: [isColorToken],
      shadow: [isShadowToken],
    },
    // Text styles (type-label-strong-small …) set font, size, line height and tracking together: one group.
    classGroups: { "text-style": [{ type: [() => true] }] },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
