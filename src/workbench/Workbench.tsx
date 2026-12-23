"use client";

import * as React from "react";
import { Alert } from "@/components/Alert";
import { ToastProvider, useToast } from "@/components/Toast";
import { BreakdownTree } from "./Breakdown";
import { Canvas, CanvasFrame, ViewSwitch, type View } from "./Canvas";
import { playgrounds } from "./playgrounds";
import { defaultsOf, type PropValues } from "./props";
import { LivePreview, PropsPanel } from "./PropsPanel";
import { FoundationPanel, FoundationStage } from "./Foundation";
import { foundationById, type FoundationId } from "./foundations";
import { Panel, type ColorTarget, type EditMode } from "./Panel";
import { editable } from "./registry";
import { FigmaSyncModal } from "./FigmaSyncModal";
import { ReviewModal } from "./ReviewModal";
import { Versions } from "./Versions";
import { stepClass } from "./scales";
import { Sidebar, type Theme } from "./Sidebar";
import { buildSaveRequest, buildTokenSaveRequest, deriveAll, postSave, useComponentSource, type SaveResult } from "./source";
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
  return (
    <ToastProvider>
      <WorkbenchInner />
    </ToastProvider>
  );
}

function WorkbenchInner() {
  const toast = useToast();
  const [figmaSyncOpen, setFigmaSyncOpen] = React.useState(false);
  const [componentId, setComponentId] = React.useState(editable[0].id);
  const meta = editable.find((m) => m.id === componentId) ?? editable[0];
  /** A component that has a playground but no metadata (Slider): Properties and Breakdown only. */
  const [playOnly, setPlayOnly] = React.useState<string | null>(null);
  const playground = playOnly ? playgrounds[playOnly] : playgrounds[meta.name];
  const views: View[] = playOnly ? ["properties", "breakdown"] : playground ? ["properties", "style", "states", "breakdown"] : ["style", "states", "breakdown"];
  const [viewChoice, setView] = React.useState<View>("properties");
  const view: View = views.includes(viewChoice) ? viewChoice : views[0];
  /** Each playground's property values, kept while you move between components. */
  const [propValues, setPropValues] = React.useState<Record<string, PropValues>>({});
  const propsNow = playground ? propValues[playground.name] ?? defaultsOf(playground.props) : null;
  const [dots, setDots] = React.useState(true);
  const [playPart, setPlayPart] = React.useState("all");
  /** A foundation page (Colour, Radius …) replaces the component view while one is selected. */
  const [foundationId, setFoundationId] = React.useState<FoundationId | null>(null);
  const foundation = foundationId ? foundationById(foundationId) ?? null : null;
  /** The group on show in each foundation (Colour: "text"; Spacing: "Gap/"), remembered per foundation. */
  const [groups, setGroups] = React.useState<Record<string, string>>({ colour: "text" });
  const group = foundationId ? groups[foundationId] ?? "" : "";
  const setGroup = (g: string) => foundationId && setGroups((all) => ({ ...all, [foundationId]: g }));

  const [theme, setTheme] = React.useState<Theme>("light");
  const [canvasTheme, setCanvasTheme] = React.useState<Theme>("light");
  const [size, setSize] = React.useState<string>(meta.defaultSize);
  const [part, setPart] = React.useState("all");
  const [panelOpen, setPanelOpen] = React.useState(true);
  const [editMode, setEditMode] = React.useState<EditMode>("component");
  const [tokenEdits, setTokenEdits] = React.useState<TokenEdits>({});
  const [colorTarget, setColorTarget] = React.useState<ColorTarget>({
    variant: meta.matrix.variants[0],
    appearance: meta.matrix.appearances[0],
  });
  const { index, error: indexError, retry: reloadIndex } = useTokenIndex();
  const colourMode = canvasTheme === "dark" ? "Dark" : "Light";

  // Defaults come from the component's source file, so they stay true after a save.
  const source = useComponentSource(meta.id);
  const defaults = React.useMemo(() => (source.sizes ? deriveAll(meta, source.sizes) : null), [meta, source.sizes]);
  const [values, setValues] = React.useState<Record<string, SizeValues> | null>(null);
  React.useEffect(() => {
    if (defaults) setValues(defaults);
  }, [defaults]);

  // Save: dry run → review → write.
  const [review, setReview] = React.useState<{ open: boolean; preview: SaveResult | null; error: string | null; saving: boolean }>({
    open: false,
    preview: null,
    error: null,
    saving: false,
  });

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

  const selectItem = (id: string) => {
    if (id.startsWith("play:")) {
      setFoundationId(null);
      setPlayOnly(id.slice("play:".length));
      setPlayPart("all");
      return;
    }
    setPlayOnly(null);
    if (id.startsWith("foundation:")) {
      setFoundationId(id.slice("foundation:".length) as FoundationId);
      return;
    }
    setFoundationId(null);
    if (id !== componentId) selectComponent(id);
  };

  const selectComponent = (id: string) => {
    const next = editable.find((m) => m.id === id);
    if (!next) return;
    setComponentId(id);
    setSize(next.defaultSize);
    setPart("all");
    setValues(null);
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

  const ready = values && defaults && source.sizes;
  const componentChanges = ready
    ? meta.sizes.reduce((n, s) => n + meta.controls.filter((c) => values[s][c.id] !== defaults[s][c.id]).length, 0)
    : 0;
  const changes = foundation ? countEdits(tokenEdits) : componentChanges + countEdits(tokenEdits);

  // A foundation saves token edits only; a component saves its size map too.
  const saveRequest = (dryRun: boolean) =>
    foundation ? buildTokenSaveRequest(tokenEdits, dryRun) : buildSaveRequest(meta, source.sizes!, values!, tokenEdits, dryRun);
  const canSave = foundation ? true : !!ready;

  const openReview = async () => {
    if (!canSave) return;
    setReview({ open: true, preview: null, error: null, saving: false });
    try {
      const preview = await postSave(saveRequest(true));
      setReview((r) => ({ ...r, preview }));
    } catch (e) {
      setReview((r) => ({ ...r, error: (e as Error).message }));
    }
  };

  const confirmSave = async () => {
    if (!canSave) return;
    setReview((r) => ({ ...r, saving: true, error: null }));
    try {
      const result = await postSave(saveRequest(false));
      setReview({ open: false, preview: null, error: null, saving: false });
      setTokenEdits({});
      source.reload();
      reloadIndex();
      toast.show({
        status: "positive",
        title: `Saved ${result.files.length} ${result.files.length === 1 ? "file" : "files"}`,
        description: result.files.map((f) => f.path).join(", "),
      });
    } catch (e) {
      setReview((r) => ({ ...r, saving: false, error: (e as Error).message }));
    }
  };

  const openFigmaSync = () => {
    reloadIndex(); // a push from Claude Code may have changed it since the page loaded
    setFigmaSyncOpen(true);
  };

  const panel = !ready ? (
    <div data-theme={theme} className="contents">
      <div className="w-full shrink-0 rounded-container-lg border border-subtle bg-surface-section p-gap-9 shadow-elevation-medium lg:w-96 lg:self-start">
        {source.error ? (
          <Alert
            status="error"
            title={`Couldn't read ${meta.name} from its source`}
            description={`${source.error}. Check ${meta.file} still has its size map, then retry.`}
            actionLabel="Retry"
            onAction={source.reload}
          />
        ) : (
          <p className="type-body-small text-secondary">Reading {meta.file}…</p>
        )}
      </div>
    </div>
  ) : (
    <div data-theme={theme} className="contents">
      <Panel
        meta={meta}
        size={size}
        onSizeChange={setSize}
        part={part}
        onPartChange={setPart}
        values={values[size]}
        defaults={defaults[size]}
        onValueChange={(id, step) => setValues((v) => (v ? { ...v, [size]: { ...v[size], [id]: step } } : v))}
        editMode={editMode}
        onEditModeChange={setEditMode}
        index={index}
        indexError={indexError}
        onRetryIndex={reloadIndex}
        tokenEdits={tokenEdits}
        onTokenEdit={editToken}
        colourMode={colourMode}
        colorTarget={colorTarget}
        onColorTargetChange={setColorTarget}
        changes={changes}
        onResetAll={() => {
          setValues(defaults);
          setTokenEdits({});
        }}
        copyText={copyTextFor(meta, values, tokenEdits, index)}
        onSave={openReview}
        unsyncedCount={index?.unsynced.length ?? 0}
        onOpenFigmaSync={openFigmaSync}
        versions={
          <Versions
            componentId={meta.id}
            values={values}
            tokenEdits={tokenEdits}
            onLoad={(v) => {
              // Fill in any size the version doesn't have (e.g. saved before a size existed) from the source.
              setValues(Object.fromEntries(meta.sizes.map((s) => [s, { ...defaults[s], ...v.values[s] }])));
              setTokenEdits(v.tokenEdits ?? {});
              toast.show({ status: "info", title: `Loaded “${v.name}”`, description: "Only the canvas changed. Save to write it to code." });
            }}
          />
        }
      />
    </div>
  );

  return (
    <div className="flex h-screen bg-canvas text-primary">
      <Sidebar selected={foundation ? `foundation:${foundation.id}` : playOnly ? `play:${playOnly}` : meta.id} onSelect={selectItem} theme={theme} onThemeChange={changeTheme} />
      <main className="flex min-w-0 flex-1 flex-col">
        <h1 className="sr-only">{foundation ? foundation.name : meta.name} workbench</h1>
        {foundation ? (
          <CanvasFrame
            fit
            previewStyle={previewStyle(index, tokenEdits, colourMode)}
            theme={canvasTheme}
            onThemeChange={setCanvasTheme}
            panelOpen={panelOpen}
            onTogglePanel={() => setPanelOpen((o) => !o)}
            panel={
              <div data-theme={theme} className="contents">
                <FoundationPanel
                  foundation={foundation}
                  index={index}
                  indexError={indexError}
                  onRetryIndex={reloadIndex}
                  tokenEdits={tokenEdits}
                  onTokenEdit={editToken}
                  colourMode={colourMode}
                  colourGroup={group}
                  onColourGroupChange={setGroup}
                  changes={changes}
                  onReset={() => setTokenEdits({})}
                  onSave={openReview}
                  unsyncedCount={index?.unsynced.length ?? 0}
                  onOpenFigmaSync={openFigmaSync}
                />
              </div>
            }
          >
            <FoundationStage foundation={foundation} index={index} tokenEdits={tokenEdits} colourMode={colourMode} colourGroup={group} />
          </CanvasFrame>
        ) : playground && propsNow && (view === "properties" || playOnly) ? (
          <CanvasFrame
            fit
            toolbarStart={<ViewSwitch value={view} onChange={setView} views={views} />}
            previewStyle={previewStyle(index, tokenEdits, colourMode)}
            theme={canvasTheme}
            onThemeChange={setCanvasTheme}
            dots={dots}
            onDotsChange={setDots}
            panelOpen={panelOpen}
            onTogglePanel={() => setPanelOpen((o) => !o)}
            panel={
              <div data-theme={theme} className="contents">
                <PropsPanel
                  playground={playground}
                  values={propsNow}
                  onChange={(v) => setPropValues((all) => ({ ...all, [playground.name]: v }))}
                  canvasTheme={canvasTheme}
                  onCanvasThemeChange={setCanvasTheme}
                  dots={dots}
                  onDotsChange={setDots}
                />
              </div>
            }
          >
            {view === "breakdown" && playground.parts ? (
              <BreakdownTree
                name={playground.name}
                file={playground.file}
                rootPreview={<LivePreview playground={playground} values={propsNow} compact />}
                parts={playground.parts}
                ctx={{ size: "medium", className: "", classes: {} }}
                part={playPart}
                onSelect={setPlayPart}
              />
            ) : (
              <LivePreview playground={playground} values={propsNow} />
            )}
          </CanvasFrame>
        ) : (
          <Canvas
            view={view}
            onViewChange={setView}
            views={views}
            dots={dots}
            onDotsChange={setDots}
            meta={meta}
            size={size}
            values={values ? values[size] : null}
            className={values ? classesFor(meta, values[size]) : ""}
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
            panel={panel}
          />
        )}
      </main>
      <ReviewModal
        open={review.open}
        onOpenChange={(open) => !review.saving && setReview((r) => ({ ...r, open }))}
        preview={review.preview}
        error={review.error}
        saving={review.saving}
        onConfirm={confirmSave}
      />
      <FigmaSyncModal
        open={figmaSyncOpen}
        onOpenChange={setFigmaSyncOpen}
        index={index}
        onDiscarded={(message) => {
          reloadIndex();
          toast.show({ status: "positive", title: "Discarded the token changes", description: message });
        }}
      />
    </div>
  );
}
