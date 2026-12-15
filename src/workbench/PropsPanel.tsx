"use client";

import * as React from "react";
import { Check, Copy, Grid3x3, Moon, RotateCcw, Sun } from "@/icons";
import { Button } from "@/components/Button";
import { IconButton } from "@/components/IconButton";
import { Tooltip } from "@/components/Tooltip";
import { codeFor, defaultsOf, propsOf, type Playground, type PropValues } from "./props";
import type { Theme } from "./Sidebar";
import { ChoiceRow, FoldSection, NumberRow, PanelCard, PropHelp, SwitchRow, TextRow } from "./ui";

/** One live, usable instance of the component with the panel's props (no matrix: that's the Style view). */
export function LivePreview({ playground, values, compact = false }: { playground: Playground; values: PropValues; compact?: boolean }) {
  const { component: Comp } = playground;
  const { children, ...props } = propsOf(playground, values);
  // Uncontrolled props (Slider's defaultValue) only apply on mount, so those values remount the instance.
  const key = (playground.remountOn ?? []).map((id) => String(values[id])).join("|");
  const instance = (
    <Comp key={key} {...props}>
      {children as React.ReactNode}
    </Comp>
  );
  // In a breakdown card: just the instance, sized to the card.
  if (compact) return <div className={playground.previewClassName ? "w-44" : "flex justify-center"}>{instance}</div>;
  return (
    <figure className="flex w-full flex-1 flex-col items-center justify-center gap-gap-9 py-gap-16">
      <div className={playground.previewClassName ?? "flex justify-center"}>{instance}</div>
      <figcaption className="type-caption-medium text-secondary">Live: try it</figcaption>
    </figure>
  );
}

export function PropsPanel({
  playground,
  values,
  onChange,
  canvasTheme,
  onCanvasThemeChange,
  dots,
  onDotsChange,
  note = "Properties change only this preview. Style and Tokens change the component.",
}: {
  /** The line under Copy code. */
  note?: string;
  playground: Playground;
  values: PropValues;
  onChange: (values: PropValues) => void;
  canvasTheme: Theme;
  onCanvasThemeChange: (t: Theme) => void;
  dots: boolean;
  onDotsChange: (dots: boolean) => void;
}) {
  const defaults = React.useMemo(() => defaultsOf(playground.props), [playground]);
  const changed = playground.props.some((p) => values[p.id] !== defaults[p.id]);
  const set = (id: string, v: string | number | boolean) => onChange({ ...values, [id]: v });
  const [copied, setCopied] = React.useState(false);
  const helpBase = React.useId();

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(codeFor(playground.name, propsOf(playground, values)));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked: the button just doesn't confirm.
    }
  };

  return (
    <PanelCard aria-label={`${playground.name} properties`} className="w-full shrink-0 lg:max-h-full lg:w-80 lg:self-start lg:overflow-y-auto">
      <h2 className="flex items-baseline gap-gap-4 px-gap-2">
        <span className="font-mono type-label-strong-medium text-primary">{playground.name}</span>
        <span className="type-label-medium text-secondary">Properties</span>
      </h2>

      <FoldSection title="Component">
        {playground.props
          .filter((p) => !p.showIf || p.showIf(values))
          .map((p) => {
            const help = p.help?.(values);
            const helpId = help ? `${helpBase}-${p.id}` : undefined;
            const v = values[p.id];
            let row: React.ReactNode;
            switch (p.control.kind) {
              case "boolean":
                row = <SwitchRow label={p.label} icon={p.icon} checked={v === true} onChange={(c) => set(p.id, c)} />;
                break;
              case "choice":
                row = <ChoiceRow label={p.label} icon={p.icon} options={p.control.options} value={String(v)} onChange={(c) => set(p.id, c)} />;
                break;
              case "number":
                row = (
                  <NumberRow
                    label={p.label}
                    icon={p.icon}
                    value={Number(v)}
                    min={p.control.min}
                    max={p.control.max}
                    step={p.control.step}
                    helpId={helpId}
                    onChange={(n) => set(p.id, n)}
                  />
                );
                break;
              default:
                row = <TextRow label={p.label} icon={p.icon} value={String(v)} onChange={(t) => set(p.id, t)} />;
            }
            return (
              <React.Fragment key={p.id}>
                {row}
                <PropHelp id={helpId}>{help}</PropHelp>
              </React.Fragment>
            );
          })}
      </FoldSection>

      <FoldSection title="Canvas">
        <ChoiceRow
          label="Theme"
          icon={canvasTheme === "light" ? <Sun /> : <Moon />}
          options={["light", "dark"]}
          value={canvasTheme}
          onChange={(t) => onCanvasThemeChange(t as Theme)}
        />
        <SwitchRow label="Dotted background" icon={<Grid3x3 />} checked={dots} onChange={onDotsChange} />
      </FoldSection>

      <div className="flex items-center gap-gap-2 border-t border-subtle pt-gap-7">
        <Tooltip content="Reset the properties" size="small">
          <IconButton aria-label="Reset the properties" icon={<RotateCcw />} disabled={!changed} onClick={() => onChange(defaults)} />
        </Tooltip>
        <Button className="ml-gap-3 flex-1" variant="secondary" appearance="border" prefixIcon={copied ? <Check /> : <Copy />} onClick={copy}>
          {copied ? "Copied" : "Copy code"}
        </Button>
      </div>
      <p className="px-gap-2 type-caption-medium text-secondary">{note}</p>
    </PanelCard>
  );
}
