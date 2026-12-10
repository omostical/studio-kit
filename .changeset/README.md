# Change notes

Every pull request that changes what `@omostical/studio-kit` ships (src/components, src/icons, the tokens, the fonts)
adds one change note here. Run `npx changeset`, pick `@omostical/studio-kit`, pick the size, and write one line in the
words a designer would use. The size follows the change type in the pull request template:

| Change type | Size | Example |
|---|---|---|
| refine, refactor, a fix | patch | Toast: pressing the action closes the toast. |
| create, extend | minor | Slider: new `orientation` prop. |
| a renamed or removed prop, token or component | major | Alert: `status="error"` is now `status="danger"`. |

On `main`, the Release workflow gathers the notes into one "Release" pull request that bumps the version and writes
`packages/ui/CHANGELOG.md`. Merging that pull request is the release: it publishes the
new version to GitHub Packages (private), where projects install it from (see `packages/ui/README.md`).
