"use client";

import * as React from "react";
import { Canvas } from "./Canvas";
import { Panel, type ColorTarget, type EditMode } from "./Panel";
import { editable } from "./registry";
import { stepClass } from "./scales";
import { Sidebar, type Theme } from "./Sidebar";
import { countEdits, previewStyle, primitiveName, useTokenIndex, type TokenEdits, type TokenIndex } from "./tokens";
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

function copyTextFor(meta: ComponentMeta, values: Record<string, SizeValues>, edits: TokenEdits, index: TokenIndex | null) {
  const lines = [`// ${meta.file} — size map`, "size: {", ...meta.sizes.map((s) => `  ${s}: "${classesFor(meta, values[s])}",`), "},"];
  const tokenLines = Object.entries(edits).flatMap(([cssVar, modes]) =>
    Object.entries(modes).map(([mode, prim]) => `${index?.tokens[cssVar]?.path ?? cssVar} (${mode}) → ${primitiveName(index, prim)}`)
  );
  if (tokenLines.length) lines.push("", "// Token changes (tokens/figma, not yet in Figma)", ...tokenLines.map((l) => `// ${l}`));
  return lines.join("\n");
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
  const [editMode, setEditMode] = React.useState<EditMode>("component");
  const [tokenEdits, setTokenEdits] = React.useState<TokenEdits>({});
  const [colorTarget, setColorTarget] = React.useState<ColorTarget>({
    variant: meta.matrix.variants[0],
    appearance: meta.matrix.appearances[0],
  });
  const { index, error: indexError, retry } = useTokenIndex();
  const colourMode = canvasTheme === "dark" ? "Dark" : "Light";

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
    setColorTarget({ variant: next.matrix.variants[0], appearance: next.matrix.appearances[0] });
  };

  const editToken = (cssVar: string, mode: string, primitive: string, defaultVar: string) =>
    setTokenEdits((all) => {
      const modes = { ...all[cssVar] };
      if (primitive === defaultVar) delete modes[mode];
      else modes[mode] = primitive;
      const next = { ...all, [cssVar]: modes };
      if (Object.keys(modes).length === 0) delete next[cssVar];
      return next;
    });

  const componentChanges = meta.sizes.reduce(
    (n, s) => n + meta.controls.filter((c) => values[s][c.id] !== meta.defaults[s][c.id]).length,
    0
  );
  const changes = componentChanges + countEdits(tokenEdits);

  return (
    <div className="flex min-h-screen flex-col bg-static-fill-foreground text-static-text-strong lg:h-screen lg:flex-row">
      <Sidebar selected={meta.id} onSelect={selectComponent} theme={theme} onThemeChange={changeTheme} />
      <main className="flex min-w-0 flex-1 flex-col">
        <h1 className="sr-only">{meta.name} workbench</h1>
        <Canvas
          meta={meta}
          size={size}
          className={classesFor(meta, values[size])}
          previewStyle={previewStyle(index, tokenEdits, colourMode)}
          part={part}
          onPick={setPart}
          colorTarget={editMode === "token" ? colorTarget : null}
          onPickCell={(variant, appearance) => {
            setColorTarget({ variant, appearance });
            setEditMode("token");
          }}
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
                editMode={editMode}
                onEditModeChange={setEditMode}
                index={index}
                indexError={indexError}
                onRetryIndex={retry}
                tokenEdits={tokenEdits}
                onTokenEdit={editToken}
                colourMode={colourMode}
                colorTarget={colorTarget}
                onColorTargetChange={setColorTarget}
                changes={changes}
                onResetAll={() => {
                  setValues(clone(meta.defaults));
                  setTokenEdits({});
                }}
                copyText={copyTextFor(meta, values, tokenEdits, index)}
              />
            </div>
          }
        />
      </main>
    </div>
  );
}
