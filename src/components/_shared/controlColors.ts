// GENERATED once from the Figma Button spec by a one-off script (see docs/HANDOFF.md, Phase 2).
// Every class is a literal so Tailwind can find it. Figma: Variant × Style × State on the Button/Icon Button sets.
// Filled → bg/fill/<v>[-<state>] + text/on-<v>[-<state>]; Border → border/<v> + text/<v>;
// Ghost → bg/fill/<v>-ghost[-<state>] + text/<v>. Focused → the Focus/* effect style.
// Secondary ghost and border keep the Pressed look while a menu they open is open (aria-expanded; a Tooltip around the trigger overwrites data-state).

export type ControlVariant = "primary" | "secondary" | "danger" | "success" | "inverse";
export type ControlAppearance = "filled" | "border" | "ghost";

export const controlColors: Record<ControlVariant, Record<ControlAppearance, string>> = {
  primary: {
    filled:
      "bg-fill-brand hover:bg-fill-brand-hover active:bg-fill-brand-pressed disabled:bg-fill-brand-disabled text-on-brand hover:text-on-brand-hover active:text-on-brand-pressed disabled:text-on-brand-disabled shadow-controls-control disabled:shadow-none",
    border:
      "bg-control border border-brand hover:border-brand-hover active:border-brand-pressed disabled:border-brand-disabled text-brand hover:text-brand-hover active:text-brand-pressed disabled:text-brand-disabled shadow-controls-control disabled:shadow-none",
    ghost:
      "bg-fill-brand-ghost hover:bg-fill-brand-ghost-hover active:bg-fill-brand-ghost-pressed disabled:bg-transparent text-brand hover:text-brand-hover active:text-brand-pressed disabled:text-brand-disabled",
  },
  secondary: {
    filled:
      "bg-fill-neutral hover:bg-fill-neutral-hover active:bg-fill-neutral-pressed disabled:bg-fill-neutral-disabled text-on-neutral hover:text-on-neutral-hover active:text-on-neutral-pressed disabled:text-on-neutral-disabled",
    border:
      "bg-control border border-control hover:border-control-hover active:border-control-pressed aria-expanded:border-control-pressed disabled:border-control-disabled text-control hover:text-control-hover active:text-control-pressed disabled:text-control-disabled shadow-controls-control disabled:shadow-none",
    ghost:
      "bg-fill-ghost hover:bg-fill-ghost-hover active:bg-fill-ghost-pressed aria-expanded:bg-fill-ghost-pressed disabled:bg-transparent text-control hover:text-control-hover active:text-control-pressed disabled:text-control-disabled",
  },
  danger: {
    filled:
      "bg-fill-danger hover:bg-fill-danger-hover active:bg-fill-danger-pressed disabled:bg-fill-danger-disabled text-on-danger hover:text-on-danger-hover active:text-on-danger-pressed disabled:text-on-danger-disabled shadow-controls-control disabled:shadow-none",
    border:
      "bg-control border border-danger hover:border-danger-hover active:border-danger-pressed disabled:border-danger-disabled text-danger hover:text-danger-hover active:text-danger-pressed disabled:text-danger-disabled shadow-controls-control disabled:shadow-none",
    ghost:
      "bg-fill-danger-ghost hover:bg-fill-danger-ghost-hover active:bg-fill-danger-ghost-pressed disabled:bg-transparent text-danger hover:text-danger-hover active:text-danger-pressed disabled:text-danger-disabled",
  },
  success: {
    filled:
      "bg-fill-success hover:bg-fill-success-hover active:bg-fill-success-pressed disabled:bg-fill-success-disabled text-on-success hover:text-on-success-hover active:text-on-success-pressed disabled:text-on-success-disabled shadow-controls-control disabled:shadow-none",
    border:
      "bg-control border border-success hover:border-success-hover active:border-success-pressed disabled:border-success-disabled text-success hover:text-success-hover active:text-success-pressed disabled:text-success-disabled shadow-controls-control disabled:shadow-none",
    ghost:
      "bg-fill-success-ghost hover:bg-fill-success-ghost-hover active:bg-fill-success-ghost-pressed disabled:bg-transparent text-success hover:text-success-hover active:text-success-pressed disabled:text-success-disabled",
  },
  inverse: {
    filled:
      "bg-fill-inverse hover:bg-fill-inverse-hover active:bg-fill-inverse-pressed disabled:bg-fill-inverse-disabled text-on-inverse hover:text-on-inverse-hover active:text-on-inverse-pressed disabled:text-on-inverse-disabled shadow-controls-control disabled:shadow-none",
    border:
      "bg-transparent border border-inverse-control hover:border-inverse-control-hover active:border-inverse-control-pressed disabled:border-inverse-control-disabled text-inverse-control hover:text-inverse-control-hover active:text-inverse-control-pressed disabled:text-inverse-control-disabled shadow-controls-control disabled:shadow-none",
    ghost:
      "bg-fill-inverse-ghost hover:bg-fill-inverse-ghost-hover active:bg-fill-inverse-ghost-pressed disabled:bg-transparent text-inverse-control hover:text-inverse-control-hover active:text-inverse-control-pressed disabled:text-inverse-control-disabled",
  },
};

export const controlFocus: Record<ControlVariant, string> = {
  "primary": "focus-visible:shadow-focus-base",
  "secondary": "focus-visible:shadow-focus-base",
  "danger": "focus-visible:shadow-focus-danger",
  "success": "focus-visible:shadow-focus-success",
  "inverse": "focus-visible:shadow-focus-inversed"
};
