# @studio-kit/ui

Studio Kit as a package: the React components, the icons, the design tokens (light and dark) and the fonts, built
from the StudioKIT 2.0 Figma library. Docs, the workbench and Storybook live in the repository this package comes
from.

## Use it in a project

Needs React 19 and Tailwind CSS v4 (the components are styled with Tailwind classes that the tokens define).

1. Install it:

   ```bash
   npm install @studio-kit/ui
   ```

2. In your global CSS, after Tailwind:

   ```css
   @import "tailwindcss";
   @import "@studio-kit/ui/styles.css";
   ```

   That brings the token utilities (`bg-fill-brand`, `p-gap-9`, `type-label-strong-small` …), their light and dark
   values, Inter and Geist Mono, and tells Tailwind which classes the components use.

3. Use the components and icons:

   ```tsx
   import { Button, Input } from "@studio-kit/ui";
   import { Plus } from "@studio-kit/ui/icons";

   <Button prefixIcon={<Plus />}>Create</Button>
   ```

Dark mode: `data-theme="dark"` on any parent element, `<html>` for the whole app.

**For AI agents in the project:** add this line to the project's `AGENTS.md` (or `CLAUDE.md`), so agents build with
the kit instead of inventing UI:

```md
Build UI only from @studio-kit/ui and its token classes. Every token, its light and dark value and when to use it:
node_modules/@studio-kit/ui/dist/DESIGN.md. No hex codes, no Tailwind palette classes, no other icon packages.
```

## Updates

Every release has a version number and a changelog (`CHANGELOG.md` in this folder):

- **patch** (1.4.2 → 1.4.3): fixes. Safe to take.
- **minor** (1.4 → 1.5): new components or props. Safe to take.
- **major** (1.x → 2.0): something was renamed or removed. Read the changelog first.

To get updates without thinking about them, install Renovate in the project and let it merge patch and minor
updates when the project's checks pass:

```json
{
  "extends": ["config:recommended"],
  "packageRules": [
    { "matchPackageNames": ["@studio-kit/ui"], "matchUpdateTypes": ["minor", "patch"], "automerge": true }
  ]
}
```

## Working on the package (in the Studio Kit repository)

The package builds from `src/components`, `src/icons` and `src/styles/generated` where they already live, so
nothing about day-to-day work changes.

```bash
npm run package:build
```

builds it into `packages/ui/dist`. Every pull request that changes what it ships adds a change note
(`npx changeset`, see `.changeset/README.md`).

**Not published yet.** `"private": true` in `package.json` stops an accidental publish until the registry is
chosen: npm (public or private) or GitHub Packages. The Nucleo licence covers the icons in this public repository;
check that it also covers shipping them in a package before publishing it publicly.
