---
name: figma-push
description: Push token edits made in the workbench (or by hand in tokens/figma) to the StudioKIT 2.0 Figma Variables through the Figma Console MCP, then record them as synced. Use when someone asks to push, sync or send token changes to Figma, or when `npm run tokens:unsynced` lists changes.
---

# /figma-push — send unsynced token changes to Figma

The workbench saves token edits into `tokens/figma/*.tokens.json`. Each token records the value Figma last
exported (`lastSyncedValue`), so the difference is what Figma doesn't have yet. This pushes exactly those
values to the same Figma variables (by `variableId`), and never overwrites a variable a designer has changed in
Figma since the export.

## 1. See what will change
`npm run -s tokens:unsynced`. If it says everything matches, stop: nothing to push.
Tell the user the list (token, mode, Figma value → new value) in a short table before writing anything to Figma.

## 2. Check Figma is connected
`figma_get_status` with `probe: true`. If no file is connected, ask the user to open StudioKIT 2.0 in Figma
Desktop and run **Plugins → Development → Figma Desktop Bridge**, then probe again. The connected file must be
StudioKIT 2.0 (file key `4Rian5XWvky57QI46fqqRd`, also in each tokens file's `$extensions`); if it isn't, stop.

## 3. Push
`npm run -s tokens:push` prints self-contained plugin code. Run it unchanged with `figma_execute`
(timeout 30000). It returns one row per change with a `status`:

| status | meaning | what to do |
|---|---|---|
| `pushed` | Figma now has the new value | — |
| `already` | Figma already had it | — |
| `conflict` | Figma's value changed since the export (`figmaNow`) | Don't force it. Tell the user; they choose: keep Figma's (`npm run tokens:discard`, then re-export) or re-point it in Figma by hand |
| `missing` / `no-mode` / `failed` | variable or mode gone, or an error | Report it; usually re-export from Figma |

The Starter plan can block edits to some modes (see `tokens/README.md`, Known gaps): those come back `failed`.

## 4. Record what Figma accepted
Save the JSON result to a file in the scratchpad and run `npm run -s tokens:mark-synced -- <file>`. It sets
`lastSyncedValue` to the new value for every `pushed`/`already` row (in every mode file of that collection) and
lists the rest. Then `npm run -s tokens:unsynced && npm run tokens:check`.

## 5. Report
What went to Figma, anything left unsynced and why. Remind the user to commit `tokens/figma/` (the
`lastSyncedValue` updates) together with the token edits. Optionally confirm in Figma with
`figma_get_variables` / a screenshot of a component that uses the token.
