import { ArrowLeftRight, ArrowRight, Hash, Layers, Palette, Plus, RefreshCw, Rows3, Ruler, Scaling, Type, XCircle } from "@/icons";
import { Button } from "@/components/Button";
import buttonStory from "@/components/Button/Button.stories";
import { Input } from "@/components/Input";
import { Slider } from "@/components/Slider";
import sliderStory from "@/components/Slider/Slider.stories";
import { propsFromStory, type Playground, type StoryMeta } from "./props";

/**
 * Playgrounds: what each component's Properties panel adds to its story. Keyed by the component's name in the
 * sidebar. A component listed here can be opened in the workbench even without a `.meta.tsx` (it then has
 * Properties and Breakdown, but no Style mode).
 */

// Slider's thumb and track, drawn with the same classes as Slider.tsx so the breakdown shows the real parts.
const THUMB = "flex h-control-xsmall items-center gap-gap-2 rounded-control-md border-2 border-brand bg-surface-section px-gap-3 shadow-controls-control";
const GRIP = "block h-size-3 w-px bg-border-brand";

const slider: Playground = {
  name: "Slider",
  file: "src/components/Slider/Slider.tsx",
  component: Slider,
  previewClassName: "w-full max-w-96",
  props: propsFromStory(
    sliderStory as StoryMeta,
    {
      label: { icon: <Type /> },
      range: { label: "Range", control: { kind: "boolean" }, default: false, icon: <ArrowLeftRight /> },
      steps: { label: "Steps", control: { kind: "boolean" }, default: false, icon: <Ruler /> },
      stepCount: {
        label: "Number of steps",
        control: { kind: "number", min: 2, max: 20, step: 1 },
        default: 5,
        icon: <Ruler />,
        showIf: (v) => v.steps === true,
        help: (v) => `The spaces between stops: ${Number(v.stepCount) + 1} stops, 0 and 100 included.`,
      },
      labelPosition: { label: "Labels", icon: <Rows3 /> },
      showLabels: { label: "Min and max", default: true, icon: <Hash />, showIf: (v) => v.labelPosition !== "inputs" },
      disabled: { icon: <XCircle /> },
    },
    { order: ["label", "range", "steps", "stepCount", "labelPosition", "showLabels", "disabled"] }
  ),
  toProps: (v) => ({
    label: v.label,
    defaultValue: v.range ? [20, 60] : [40],
    step: v.steps ? 100 / Number(v.stepCount) : undefined,
    labelPosition: v.labelPosition,
    showLabels: v.labelPosition === "inputs" ? undefined : v.showLabels,
    disabled: v.disabled,
  }),
  remountOn: ["range", "steps", "stepCount"],
  parts: [
    {
      id: "root",
      label: "Root",
      file: "@radix-ui/react-slider",
      source: "radix",
      description: "Slider.Root: the value, keyboard steps and the thumbs' slider roles.",
      preview: () => <span className="type-caption-medium text-secondary">min · step · max</span>,
    },
    {
      id: "track",
      label: "Track",
      parent: "root",
      file: "@radix-ui/react-slider",
      source: "radix",
      description: "Slider.Track: the 4px line in border/default.",
      preview: () => <span className="block h-size-3 w-32 rounded-control-full bg-border-default" />,
    },
    {
      id: "range",
      label: "Fill",
      parent: "track",
      file: "@radix-ui/react-slider",
      source: "radix",
      description: "Slider.Range: the filled part, bg/fill/brand.",
      preview: () => (
        <span className="relative block h-size-3 w-32 overflow-hidden rounded-control-full bg-border-default">
          <span className="absolute inset-y-0 left-0 w-1/2 bg-fill-brand" />
        </span>
      ),
    },
    {
      id: "thumb",
      label: "Thumb",
      parent: "root",
      file: "@radix-ui/react-slider",
      source: "radix",
      description: "Slider.Thumb: the pill you drag, with three grip lines (custom styling on the Radix part).",
      preview: () => (
        <span className={THUMB}>
          <span className={GRIP} />
          <span className={GRIP} />
          <span className={GRIP} />
        </span>
      ),
    },
    {
      id: "labels",
      label: "Min and max",
      file: "src/components/Slider/Slider.tsx",
      source: "custom",
      description: "The min and max text beside or under the track (labelPosition side or bottom).",
      preview: () => (
        <span className="flex w-32 justify-between type-number-small text-secondary">
          <span>0</span>
          <span>100</span>
        </span>
      ),
    },
    {
      id: "inputs",
      label: "Inputs",
      parent: "labels",
      look: true,
      file: "src/components/Slider/Slider.tsx",
      source: "custom",
      description: "labelPosition inputs: the min and max become number fields for exact values.",
      preview: () => <Input size="small" aria-label="Value" defaultValue="40" wrapperClassName="w-20" readOnly />,
    },
  ],
};

const button: Playground = {
  name: "Button",
  file: "src/components/Button/Button.tsx",
  component: Button,
  props: propsFromStory(
    buttonStory as StoryMeta,
    {
      children: { icon: <Type /> },
      variant: { icon: <Palette /> },
      appearance: { label: "Style", icon: <Layers /> },
      size: { icon: <Scaling /> },
      prefixIcon: { label: "Prefix icon", control: { kind: "boolean" }, default: true, icon: <Plus /> },
      suffixIcon: { label: "Suffix icon", control: { kind: "boolean" }, default: false, icon: <ArrowRight /> },
      loading: { icon: <RefreshCw /> },
      disabled: { icon: <XCircle /> },
    },
    { order: ["children", "variant", "appearance", "size", "prefixIcon", "suffixIcon", "loading", "disabled"] }
  ),
  toProps: (v) => ({
    variant: v.variant,
    appearance: v.appearance,
    size: v.size,
    prefixIcon: v.prefixIcon ? <Plus /> : undefined,
    suffixIcon: v.suffixIcon ? <ArrowRight /> : undefined,
    loading: v.loading,
    disabled: v.disabled,
    children: v.children,
  }),
};

export const playgrounds: Record<string, Playground> = { Slider: slider, Button: button };

