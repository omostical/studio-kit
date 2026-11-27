"use client";

import * as React from "react";
import { Canvas } from "./Canvas";
import { Panel } from "./Panel";
import { editable } from "./registry";
import { stepClass } from "./scales";
import { Sidebar, type Theme } from "./Sidebar";
import type { ComponentMeta, SizeValues } from "./types";

const THEME_KEY = "workbench:theme";

function readTheme(): Theme {
  try {
    return localStorage.getItem(THEME_KEY) === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

const clone = (d: Record<string, SizeValues>) => JSON.parse(JSON.stringify(d)) as Record<string, SizeValues>;

function classesFor(meta: ComponentMeta, v: SizeValues) {
  return meta.controls.map((c) => stepClass(c.scale, v[c.id])).join(" ");
}

export function Workbench() {
  const [componentId, setComponentId] = React.useState(editable[0].id);
  const meta = editable.find((m) => m.id === componentId) ?? editable[0];

  const [theme, setTheme] = React.useState<Theme>("light");
  const [canvasTheme, setCanvasTheme] = React.useState<Theme>("light");
  const [size, setSize] = React.useState<string>(meta.defaultSize);
  const [part, setPart] = React.useState("all");
  const [panelOpen, setPanelOpen] = React.useState(true);
  const [values, setValues] = React.useState(() => clone(meta.defaults));

  // Workbench theme lives on <html> so menus and tooltips (portalled to <body>) follow it.
  React.useEffect(() => {
    const saved = readTheme();
    setTheme(saved);
    setCanvasTheme(saved);
  }, []);
  React.useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Private mode: the theme just isn't remembered.
    }
    return () => {
      delete root.dataset.theme;
    };
  }, [theme]);

  const changeTheme = (t: Theme) => {
    setTheme(t);
    setCanvasTheme(t);
  };

  const selectComponent = (id: string) => {
    const next = editable.find((m) => m.id === id);
    if (!next) return;
    setComponentId(id);
    setSize(next.defaultSize);
    setPart("all");
    setValues(clone(next.defaults));
  };

  const changes = meta.sizes.reduce(
    (n, s) => n + meta.controls.filter((c) => values[s][c.id] !== meta.defaults[s][c.id]).length,
    0
  );

  const copyText = [
    "size: {",
    ...meta.sizes.map((s) => `  ${s}: "${classesFor(meta, values[s])}",`),
    "},",
  ].join("\n");

  return (
    <div className="flex min-h-screen flex-col bg-static-fill-foreground text-static-text-strong lg:h-screen lg:flex-row">
      <Sidebar selected={meta.id} onSelect={selectComponent} theme={theme} onThemeChange={changeTheme} />
      <main className="flex min-w-0 flex-1 flex-col">
        <h1 className="sr-only">{meta.name} workbench</h1>
        <Canvas
          meta={meta}
          size={size}
          className={classesFor(meta, values[size])}
          part={part}
          onPick={setPart}
          theme={canvasTheme}
          onThemeChange={setCanvasTheme}
          panelOpen={panelOpen}
          onTogglePanel={() => setPanelOpen((o) => !o)}
          panel={
            <div data-theme={theme} className="contents">
              <Panel
                meta={meta}
                size={size}
                onSizeChange={setSize}
                part={part}
                onPartChange={setPart}
                values={values[size]}
                onValueChange={(id, step) => setValues((v) => ({ ...v, [size]: { ...v[size], [id]: step } }))}
                changes={changes}
                onResetAll={() => setValues(clone(meta.defaults))}
                copyText={copyText}
              />
            </div>
          }
        />
      </main>
    </div>
  );
}
