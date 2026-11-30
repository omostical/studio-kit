import "server-only";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import ts from "typescript";

/**
 * Where each editable component keeps its size map: the `cva(...)` call assigned to `variable`, and the
 * `variants.size` object inside it. Server-side, so the save route never takes a file path from the browser.
 */
export const componentSources: Record<string, { file: string; variable: string }> = {
  button: { file: "src/components/Button/Button.tsx", variable: "buttonVariants" },
  iconbutton: { file: "src/components/IconButton/IconButton.tsx", variable: "iconButtonVariants" },
  // Input's size map is the shared field box, so it also sizes Select.
  input: { file: "src/components/_shared/field.tsx", variable: "fieldBoxVariants" },
  tabs: { file: "src/components/Tabs/Tabs.tsx", variable: "tabsTriggerVariants" },
  badge: { file: "src/components/Badge/Badge.tsx", variable: "badgeVariants" },
  tag: { file: "src/components/Tag/Tag.tsx", variable: "tagVariants" },
  checkbox: { file: "src/components/Checkbox/Checkbox.tsx", variable: "boxVariants" },
  // The circle's size map; the dot inside has its own (dotVariants), not edited yet.
  radiobutton: { file: "src/components/RadioButton/RadioButton.tsx", variable: "controlVariants" },
  // The track's size map; items have their own (itemVariants), not edited yet.
  segmentedcontrol: { file: "src/components/SegmentedControl/SegmentedControl.tsx", variable: "trackVariants" },
  avatar: { file: "src/components/Avatar/Avatar.tsx", variable: "avatarVariants" },
};

export interface SizeLiteral {
  /** Size key, e.g. "medium". */
  size: string;
  /** The class string as written. */
  value: string;
  /** Character range of the string literal (including quotes) in the file. */
  start: number;
  end: number;
}

const ROOT = process.cwd();

const propName = (p: ts.ObjectLiteralElementLike) =>
  ts.isPropertyAssignment(p) && (ts.isIdentifier(p.name) || ts.isStringLiteral(p.name)) ? p.name.text : undefined;

function objectProp(obj: ts.ObjectLiteralExpression, name: string) {
  const p = obj.properties.find((x) => propName(x) === name);
  return p && ts.isPropertyAssignment(p) ? p.initializer : undefined;
}

/** Finds the size map of a component's cva call. Throws with a clear message if the code doesn't have the expected shape. */
export function readSizeMap(id: string): { file: string; text: string; sizes: SizeLiteral[] } {
  const source = componentSources[id];
  if (!source) throw new Error(`Unknown component "${id}"`);
  const text = readFileSync(join(ROOT, source.file), "utf8");
  const sf = ts.createSourceFile(source.file, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);

  let sizes: SizeLiteral[] | null = null;
  const visit = (node: ts.Node) => {
    if (
      ts.isVariableDeclaration(node) &&
      ts.isIdentifier(node.name) &&
      node.name.text === source.variable &&
      node.initializer &&
      ts.isCallExpression(node.initializer)
    ) {
      const config = node.initializer.arguments[1];
      const variants = config && ts.isObjectLiteralExpression(config) ? objectProp(config, "variants") : undefined;
      const size = variants && ts.isObjectLiteralExpression(variants) ? objectProp(variants, "size") : undefined;
      if (size && ts.isObjectLiteralExpression(size)) {
        sizes = size.properties.flatMap((p) => {
          const name = propName(p);
          if (!name || !ts.isPropertyAssignment(p)) return [];
          const init = p.initializer;
          if (!ts.isStringLiteral(init) && !ts.isNoSubstitutionTemplateLiteral(init)) return [];
          return [{ size: name, value: init.text, start: init.getStart(sf), end: init.getEnd() }];
        });
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(sf);
  if (!sizes) throw new Error(`Couldn't find ${source.variable}'s variants.size map in ${source.file}`);
  return { file: source.file, text, sizes };
}
