// Tag colour classes — one row per Figma Tag "Color" option. Literal classes so Tailwind can find them.
// Filled → bg/category/<colour>-subtle + text/category/<colour>-on-subtle;
// Border → bg/control + border/category/<colour> + text/category/<colour>-on-subtle.
export const tagColors = ["brand", "red", "pink", "violet", "purple", "indigo", "blue", "cyan", "teal", "green", "lime", "yellow", "orange"] as const;
export type TagColor = (typeof tagColors)[number];

export const tagColorClasses: Record<TagColor, { filled: string; border: string }> = {
  brand: {
    filled: "bg-category-brand-subtle border-transparent text-category-brand-on-subtle",
    border: "bg-control border-category-brand text-category-brand-on-subtle",
  },
  red: {
    filled: "bg-category-red-subtle border-transparent text-category-red-on-subtle",
    border: "bg-control border-category-red text-category-red-on-subtle",
  },
  pink: {
    filled: "bg-category-pink-subtle border-transparent text-category-pink-on-subtle",
    border: "bg-control border-category-pink text-category-pink-on-subtle",
  },
  violet: {
    filled: "bg-category-violet-subtle border-transparent text-category-violet-on-subtle",
    border: "bg-control border-category-violet text-category-violet-on-subtle",
  },
  purple: {
    filled: "bg-category-purple-subtle border-transparent text-category-purple-on-subtle",
    border: "bg-control border-category-purple text-category-purple-on-subtle",
  },
  indigo: {
    filled: "bg-category-indigo-subtle border-transparent text-category-indigo-on-subtle",
    border: "bg-control border-category-indigo text-category-indigo-on-subtle",
  },
  blue: {
    filled: "bg-category-blue-subtle border-transparent text-category-blue-on-subtle",
    border: "bg-control border-category-blue text-category-blue-on-subtle",
  },
  cyan: {
    filled: "bg-category-cyan-subtle border-transparent text-category-cyan-on-subtle",
    border: "bg-control border-category-cyan text-category-cyan-on-subtle",
  },
  teal: {
    filled: "bg-category-teal-subtle border-transparent text-category-teal-on-subtle",
    border: "bg-control border-category-teal text-category-teal-on-subtle",
  },
  green: {
    filled: "bg-category-green-subtle border-transparent text-category-green-on-subtle",
    border: "bg-control border-category-green text-category-green-on-subtle",
  },
  lime: {
    filled: "bg-category-lime-subtle border-transparent text-category-lime-on-subtle",
    border: "bg-control border-category-lime text-category-lime-on-subtle",
  },
  yellow: {
    filled: "bg-category-yellow-subtle border-transparent text-category-yellow-on-subtle",
    border: "bg-control border-category-yellow text-category-yellow-on-subtle",
  },
  orange: {
    filled: "bg-category-orange-subtle border-transparent text-category-orange-on-subtle",
    border: "bg-control border-category-orange text-category-orange-on-subtle",
  },
};
