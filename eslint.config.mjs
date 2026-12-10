// For more info, see https://github.com/storybookjs/eslint-plugin-storybook#configuration-flat-config-format
import storybook from "eslint-plugin-storybook";

import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
  ...storybook.configs["flat/recommended"],
  // Icons come from @/icons (the team's Nucleo UI set) everywhere in src. The src/app block below repeats this rule,
  // because a later block's no-restricted-imports replaces this one for the files it matches.
  {
    files: ["src/**/*.{ts,tsx}", ".storybook/**/*.{ts,tsx}"],
    ignores: ["src/icons/**"],
    rules: {
      "no-restricted-imports": [
        "warn",
        {
          paths: [
            {
              name: "lucide-react",
              message:
                "Studio Kit uses the team's Nucleo UI icons: import from @omostical/studio-kit/icons (@/icons inside the kit). If the icon you need isn't there, add it from Nucleo (family ui, outline, 18px) as described at the top of src/icons/index.ts.",
            },
          ],
        },
      ],
    },
  },
  // Screens are built from Studio Kit components (AGENTS.md rule 1). Warnings, and CI runs eslint with
  // --max-warnings=0: a raw element merges only with `// eslint-disable-next-line no-restricted-syntax --
  // stand-in: <Gap name>`, and lint:tokens checks that name against GAPS.md.
  {
    files: ["src/app/**/*.tsx"],
    rules: {
      "no-restricted-syntax": [
        "warn",
        ...[
          ["button", "Use Button or IconButton from @/components."],
          ["input", "Use Input, Checkbox or Switch from @/components."],
          ["select", "Use Select + SelectItem from @/components."],
          ["textarea", "No Textarea component exists yet (planned)."],
        ].map(([el, use]) => ({
          selector: `JSXOpeningElement[name.name='${el}']`,
          message: `${use} If no component can do this, keep the raw <${el}> with \`// eslint-disable-next-line no-restricted-syntax -- stand-in: <Gap name>\` and add that gap to GAPS.md.`,
        })),
      ],
      "no-restricted-imports": [
        "warn",
        {
          paths: [
            {
              name: "lucide-react",
              message:
                "Studio Kit uses the team's Nucleo UI icons: import from @omostical/studio-kit/icons (@/icons inside the kit). If the icon you need isn't there, add it from Nucleo (family ui, outline, 18px) as described at the top of src/icons/index.ts.",
            },
          ],
          patterns: [
            {
              group: ["@radix-ui/*"],
              message:
                "Import the Studio Kit component from @/components instead (it wraps Radix with tokens, states and a11y). If none exists, check docs/figma-descriptions/index.json: a `planned` component has no code, so add it to GAPS.md and build a minimal stand-in from Studio Kit components and tokens (marked `// stand-in: <Gap name>`), never from Radix.",
            },
          ],
        },
      ],
    },
  },
]);

export default eslintConfig;
