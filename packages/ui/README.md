# @omostical/studio-kit

Canter is the interface kit for data-heavy apps: the kind where people spend the day in tables, boards and
records. This package has the components, the icons, the design tokens (light and dark) and the fonts. The docs, the
workbench and Storybook live in the repository it comes from. The package keeps the kit's first name, Studio Kit.

## Use it in a project

Needs React 19 and Tailwind CSS v4 (the components are styled with Tailwind classes that the tokens define).

1. Install it. The package is private on GitHub Packages, so the project tells npm where to find it, and needs a
   token to read it:

   - Make a GitHub token (classic) with only the `read:packages` scope: github.com → Settings → Developer settings →
     Personal access tokens. Keep it out of the code.
   - Put it in your shell as `NPM_TOKEN` (for example in `~/.zshrc`: `export NPM_TOKEN=…`), and in Vercel as an
     environment variable named `NPM_TOKEN` for every environment.
   - Add an `.npmrc` file at the project's root. It holds no secret, only where the token comes from, so it is
     committed:

     ```ini
     @omostical:registry=https://npm.pkg.github.com
     //npm.pkg.github.com/:_authToken=${NPM_TOKEN}
     ```

   Then:

   ```bash
   npm install @omostical/studio-kit
   ```

2. In your global CSS, after Tailwind:

   ```css
   @import "tailwindcss";
   @import "@omostical/studio-kit/styles.css";
   ```

   That brings the token utilities (`bg-fill-brand`, `p-gap-9`, `type-label-strong-small` …), their light and dark
   values, Inter and Geist Mono, and tells Tailwind which classes the components use.

3. Use the components and icons:

   ```tsx
   import { Button, Input } from "@omostical/studio-kit";
   import { Plus } from "@omostical/studio-kit/icons";

   <Button prefixIcon={<Plus />}>Create</Button>
   ```

Dark mode: `data-theme="dark"` on any parent element, `<html>` for the whole app.

**For AI agents in the project:** add this line to the project's `AGENTS.md` (or `CLAUDE.md`), so agents build with
the kit instead of inventing UI:

```md
Build UI only from @omostical/studio-kit and its token classes. Every token, its light and dark value and when to use it:
node_modules/@omostical/studio-kit/dist/DESIGN.md. No hex codes, no Tailwind palette classes, no other icon packages.
```

## Updates

Every release has a version number and a changelog (`CHANGELOG.md` in this folder):

- **patch** (1.4.2 → 1.4.3): fixes. Safe to take.
- **minor** (1.4 → 1.5): new components or props. Safe to take.
- **major** (1.x → 2.0): something was renamed or removed. Read the changelog first.

To get updates without thinking about them, install Renovate in the project and let it merge patch and minor
updates when the project's checks pass. Renovate also needs to read the private package: in the Renovate app's
settings for the project, add a secret `NPM_TOKEN` (the same read-only token), then use this `renovate.json`:

```json
{
  "extends": ["config:recommended"],
  "hostRules": [{ "matchHost": "npm.pkg.github.com", "hostType": "npm", "token": "{{ secrets.NPM_TOKEN }}" }],
  "packageRules": [
    { "matchPackageNames": ["@omostical/studio-kit"], "matchUpdateTypes": ["minor", "patch"], "automerge": true }
  ]
}
```

Automerge needs "Allow auto-merge" turned on in the project's repository settings on GitHub.

## Working on the package (in the Canter repository)

The package builds from `src/components`, `src/icons` and `src/styles/generated` where they already live, so
nothing about day-to-day work changes.

```bash
npm run package:build
```

builds it into `packages/ui/dist`. Every pull request that changes what it ships adds a change note
(`npx changeset`, see `.changeset/README.md`).

**Publishing** happens only through the Release workflow (`.github/workflows/release.yml`): merging its "Release"
pull request publishes the new version to GitHub Packages. Don't run `npm publish` by hand.

**Keep the package private.** It ships the Nucleo icons, and the Nucleo licence forbids sharing them as an icon
pack. After the first release, check github.com/omostical?tab=packages → studio-kit → Package settings: visibility
must be Private. A package made public can't be made private again.
