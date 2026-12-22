---
"@omostical/studio-kit": minor
---

Text roles and simpler style names. Typography's `variant` takes a role (`page-title`, `card-title`, `helper` …) or a style named group-size-weight (`text-sm-medium`, `heading-2xl`), where a size word always means the same size. New `numeric` prop lines up digits. The old names still work and look the same.

Fixes: `label-strong-medium` keeps its 20px line on phones, and the `type-number-*` classes line up digits by themselves.
