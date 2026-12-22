"use client";

import * as React from "react";
import { Check, X } from "@/icons";
import { cn } from "@/lib/utils";

/**
 * Chip — Figma: StudioKIT 2.0 › Chip (557:80335). Description: docs/figma-descriptions/chip.md
 *
 * A small interactive element for filters, choices and entered values. Two kinds:
 *  - Toggle (filter) chip: a `<button aria-pressed>`. Pass `pressed` + `onPressedChange`. Pressed shows the Primary
 *    variant and a check in the prefix slot (when no prefix is given), so the state isn't shown by colour alone.
 *  - Removable (input) chip: pass `onRemove`. The chip is a label plus its own "Remove <value>" button.
 * Figma property → prop:  Variant → variant · Style → appearance · Size → size · Prefix + Prefix type (Icon / Logo /
 * Avatar) → prefix · Suffix (the ×) → onRemove · Label → children · State → interaction / disabled.
 * Sizes (height · padding · gap · radius · text · icon):
 *   small  Forms/XSmall · Gap/3 × Gap/2 · Gap/0 · Control/md · Caption/Strong/Medium · 16
 *   medium Forms/Small  · Gap/6 × Gap/2 · Gap/2 · Control/lg · Label/Strong/Small    · 16
 *   large  Forms/Medium · Gap/7 × Gap/4 · Gap/3 · Control/lg · Label/Strong/Small    · 20
 * Label wrapper padding Gap/2. Colours: Secondary Filled bg/fill/subtle/* + text/control;
 * Primary Filled bg/fill/brand/* + text/on-brand/*; Border bg/field +
 * border/<v>* + text/<v>*. Focused: Focus/Base.
 */
export type ChipVariant = "primary" | "secondary";
export type ChipAppearance = "filled" | "border";
export type ChipSize = "small" | "medium" | "large";

const sizeClass: Record<ChipSize, string> = {
  small: "h-forms-xsmall px-gap-3 py-gap-2 gap-gap-0 rounded-control-md type-caption-strong-medium [&_svg]:size-size-9",
  medium: "h-forms-small px-gap-6 py-gap-2 gap-gap-2 rounded-control-lg type-label-strong-small [&_svg]:size-size-9",
  large: "h-forms-medium px-gap-7 py-gap-4 gap-gap-3 rounded-control-lg type-label-strong-small [&_svg]:size-size-9 [&>[data-prefix]_svg]:size-size-11",
};

type Tone = { base: string; interactive: string; disabled: string };
const tones: Record<ChipVariant, Record<ChipAppearance, Tone>> = {
  primary: {
    filled: {
      base: "bg-fill-brand text-on-brand",
      interactive: "hover:bg-fill-brand-hover hover:text-on-brand-hover active:bg-fill-brand-pressed active:text-on-brand-pressed",
      disabled: "bg-fill-brand-disabled text-on-brand-disabled",
    },
    border: {
      base: "border border-brand bg-field text-brand",
      interactive: "hover:border-brand-hover hover:text-brand-hover active:border-brand-pressed active:text-brand-pressed",
      disabled: "border border-brand-disabled bg-field text-brand-disabled",
    },
  },
  secondary: {
    filled: {
      base: "bg-fill-subtle text-control",
      interactive: "hover:bg-fill-subtle-hover active:bg-fill-subtle-pressed",
      disabled: "bg-fill-subtle text-on-neutral-disabled",
    },
    border: {
      base: "border border-control bg-field text-control",
      interactive: "hover:border-control-hover hover:text-control-hover active:border-control-pressed active:text-control-pressed",
      disabled: "border border-control bg-field text-on-neutral-disabled",
    },
  },
};

const root =
  "inline-flex w-fit shrink-0 items-center whitespace-nowrap transition-[background-color,border-color,color,box-shadow] duration-fast focus-visible:outline-none [&_svg]:shrink-0";

interface ChipBaseProps {
  /** Figma "Variant": `secondary` (default, neutral) or `primary`. A toggle chip shows Primary while pressed. */
  variant?: ChipVariant;
  /** Figma "Style": `filled` (default) or `border`. */
  appearance?: ChipAppearance;
  /** Figma "Size": small 24 · medium 32 (default) · large 40. */
  size?: ChipSize;
  /** Figma "Prefix": an icon, logo or small Avatar (Prefix type) before the label. */
  prefix?: React.ReactNode;
  /** Figma "Label": one or two words. */
  children: React.ReactNode;
  /** Blocks interaction. */
  disabled?: boolean;
}

export interface ChipProps extends ChipBaseProps, Omit<React.HTMLAttributes<HTMLElement>, "children" | "prefix"> {
  /** Toggle chip: on/off state, exposed as `aria-pressed`. Leave it out for a removable chip. */
  pressed?: boolean;
  /** Toggle chip: called with the new state when the chip is clicked. */
  onPressedChange?: (pressed: boolean) => void;
  /** Removable chip (Figma "Suffix" ×): called when the remove button is pressed. Makes the chip a label + button. */
  onRemove?: () => void;
  /** Accessible name of the remove button. Defaults to "Remove <label>" when the label is text. */
  removeLabel?: string;
}

/** Filter or input chip (Figma Chip). Toggle chips use `pressed`; removable chips use `onRemove`. Use Tag for read-only labels. */
const Chip = React.forwardRef<HTMLElement, ChipProps>(
  (
    { className, variant, appearance = "filled", size = "medium", prefix, children, disabled = false, pressed, onPressedChange, onRemove, removeLabel, onClick, ...props },
    ref
  ) => {
    const isToggle = pressed !== undefined && !onRemove;
    const shownVariant: ChipVariant = isToggle && pressed ? "primary" : variant ?? "secondary";
    const tone = tones[shownVariant][appearance];
    const prefixNode = prefix ?? (isToggle && pressed ? <Check /> : null);
    const content = (
      <>
        {prefixNode != null && <span data-prefix="" aria-hidden="true" className="inline-flex">{prefixNode}</span>}
        <span className="px-gap-2">{children}</span>
      </>
    );

    if (onRemove) {
      const name = removeLabel ?? (typeof children === "string" ? `Remove ${children}` : "Remove");
      return (
        <span
          ref={ref as React.Ref<HTMLSpanElement>}
          aria-disabled={disabled || undefined}
          className={cn(root, sizeClass[size], disabled ? tone.disabled : tone.base, className)}
          {...props}
        >
          {content}
          <button
            type="button"
            aria-label={name}
            disabled={disabled}
            onClick={onRemove}
            className={cn(
              "inline-flex items-center justify-center rounded-control-sm transition-shadow duration-fast focus-visible:shadow-focus-base focus-visible:outline-none disabled:pointer-events-none",
              size === "large" ? "size-size-11" : "size-size-9"
            )}
          >
            <X aria-hidden="true" />
          </button>
        </span>
      );
    }

    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        type="button"
        aria-pressed={isToggle ? pressed : undefined}
        disabled={disabled}
        onClick={(e) => {
          onClick?.(e as React.MouseEvent<HTMLElement>);
          if (isToggle && !e.defaultPrevented) onPressedChange?.(!pressed);
        }}
        className={cn(root, sizeClass[size], "cursor-pointer focus-visible:shadow-focus-base disabled:pointer-events-none", disabled ? tone.disabled : cn(tone.base, tone.interactive), className)}
        {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}
      >
        {content}
      </button>
    );
  }
);
Chip.displayName = "Chip";

export { Chip };
