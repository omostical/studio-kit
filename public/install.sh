#!/bin/sh
# Studio Kit setup: adds @omostical/studio-kit to the project in the current folder.
#
#   curl -fsSL https://studio-kit-xi.vercel.app/install | sh
#
# What it does, in order (each step says what it did, and skips what is already done):
#   1. Finds a token that can read the private package: $NPM_TOKEN, else the GitHub CLI's login (it can ask GitHub
#      for package access), else asks you to paste one. Offers to save it in your shell profile.
#   2. Adds the two GitHub Packages lines to the project's .npmrc (no secret in it: the token stays in $NPM_TOKEN).
#   3. Installs the package with the project's package manager (npm, pnpm, yarn or bun).
#   4. Adds `@import "@omostical/studio-kit/styles.css";` after `@import "tailwindcss";` in the global CSS.
#   5. Adds the Studio Kit instructions for AI agents to AGENTS.md (or CLAUDE.md).
# It never prints the token. Source: public/install.sh in https://github.com/omostical/studio-kit

set -eu

PACKAGE="@omostical/studio-kit"
SCOPE="@omostical"
REGISTRY="https://npm.pkg.github.com"
PROBE="$REGISTRY/@omostical%2fstudio-kit"
SITE="https://studio-kit-xi.vercel.app"
MARKER="<!-- studio-kit -->"

bold() { printf '\033[1m%s\033[0m\n' "$1"; }
ok() { printf '  \033[32m✓\033[0m %s\n' "$1"; }
note() { printf '  · %s\n' "$1"; }
warn() { printf '  \033[33m!\033[0m %s\n' "$1"; }
fail() { printf '\n\033[31mStopped:\033[0m %s\n' "$1" >&2; exit 1; }

# Questions read from the terminal, because this script's own input is the download.
has_tty() { [ -r /dev/tty ] && [ -w /dev/tty ] && (: </dev/tty) 2>/dev/null; }
ask_yes() {
  has_tty || return 1
  printf '  %s [Y/n] ' "$1" >/dev/tty
  read -r answer </dev/tty || return 1
  case "$answer" in [nN]*) return 1 ;; *) return 0 ;; esac
}

can_read() { [ "$(curl -s -o /dev/null -w '%{http_code}' -H "Authorization: Bearer $1" "$PROBE")" = "200" ]; }

printf '\n'
bold "Studio Kit setup"
printf '\n'

# ── 0. A project to set up ────────────────────────────────────────────────────────────────────────────────────
[ -f package.json ] || fail "no package.json here. Run this in your project's root folder."
command -v curl >/dev/null 2>&1 || fail "curl is needed."
grep -q '"tailwindcss"' package.json \
  || warn "Tailwind CSS isn't in package.json. The components are styled with Tailwind v4: add it, then rerun."

# ── 1. A token that can read the package ──────────────────────────────────────────────────────────────────────
bold "1. Access to the package"
TOKEN=""
SOURCE=""
if [ -n "${NPM_TOKEN:-}" ] && can_read "$NPM_TOKEN"; then
  TOKEN="$NPM_TOKEN"
  ok "Using \$NPM_TOKEN from your shell."
elif [ -n "${NPM_TOKEN:-}" ]; then
  warn "\$NPM_TOKEN is set but can't read $PACKAGE (it needs the read:packages scope, and access to omostical)."
fi

if [ -z "$TOKEN" ] && command -v gh >/dev/null 2>&1 && gh auth status >/dev/null 2>&1; then
  GH_TOKEN_VALUE="$(gh auth token 2>/dev/null || true)"
  if [ -n "$GH_TOKEN_VALUE" ] && can_read "$GH_TOKEN_VALUE"; then
    TOKEN="$GH_TOKEN_VALUE"
    SOURCE="gh"
    ok "Using your GitHub CLI login."
  elif ask_yes "Your GitHub CLI login can't read packages yet. Give it package access now (opens GitHub)?"; then
    gh auth refresh -h github.com -s read:packages </dev/tty >/dev/tty 2>&1 || true
    GH_TOKEN_VALUE="$(gh auth token 2>/dev/null || true)"
    if [ -n "$GH_TOKEN_VALUE" ] && can_read "$GH_TOKEN_VALUE"; then
      TOKEN="$GH_TOKEN_VALUE"
      SOURCE="gh"
      ok "GitHub CLI login can read packages now."
    fi
  fi
fi

if [ -z "$TOKEN" ]; then
  has_tty || fail "no token. Set NPM_TOKEN to a GitHub token with read:packages, then rerun. Guide: $SITE/#install"
  note "Make a GitHub token (classic) with only the read:packages scope:"
  note "https://github.com/settings/tokens/new?scopes=read:packages&description=Studio%20Kit"
  printf '  Paste it here (it stays hidden): ' >/dev/tty
  stty -echo </dev/tty 2>/dev/null || true
  read -r TOKEN </dev/tty || true
  stty echo </dev/tty 2>/dev/null || true
  printf '\n' >/dev/tty
  [ -n "$TOKEN" ] || fail "no token pasted."
  can_read "$TOKEN" || fail "that token can't read $PACKAGE. It needs the read:packages scope."
  ok "Token works."
fi

# Keep it for later installs, as $NPM_TOKEN, unless it's there already.
if [ "${NPM_TOKEN:-}" != "$TOKEN" ]; then
  case "${SHELL:-}" in
    */zsh) PROFILE="$HOME/.zshrc" ;;
    */bash) if [ -f "$HOME/.bash_profile" ]; then PROFILE="$HOME/.bash_profile"; else PROFILE="$HOME/.bashrc"; fi ;;
    *) PROFILE="$HOME/.profile" ;;
  esac
  if [ "$SOURCE" = "gh" ]; then LINE='export NPM_TOKEN="$(gh auth token 2>/dev/null)"'; else LINE="export NPM_TOKEN=$TOKEN"; fi
  if ask_yes "Save it as NPM_TOKEN in $PROFILE, so installs work in new terminals?"; then
    if grep -q '^export NPM_TOKEN=' "$PROFILE" 2>/dev/null; then
      tmp="$(mktemp)"
      grep -v '^export NPM_TOKEN=' "$PROFILE" >"$tmp"
      cat "$tmp" >"$PROFILE"
      rm -f "$tmp"
    fi
    printf '\n# Studio Kit: reads @omostical packages from GitHub Packages\n%s\n' "$LINE" >>"$PROFILE"
    ok "Saved in $PROFILE. Open a new terminal, or run: . $PROFILE"
  else
    note "Not saved. Set NPM_TOKEN in your shell before the next install in this project."
  fi
fi
export NPM_TOKEN="$TOKEN"

# ── 2. .npmrc ─────────────────────────────────────────────────────────────────────────────────────────────────
bold "2. .npmrc"
if [ -f .npmrc ] && grep -q "^$SCOPE:registry=" .npmrc; then
  ok "Already points $SCOPE at GitHub Packages."
else
  [ -f .npmrc ] && [ -n "$(tail -c 1 .npmrc)" ] && printf '\n' >>.npmrc
  printf '%s:registry=%s\n//npm.pkg.github.com/:_authToken=${NPM_TOKEN}\n' "$SCOPE" "$REGISTRY" >>.npmrc
  ok "Added the GitHub Packages lines. No secret in it: commit it."
fi

# ── 3. Install ────────────────────────────────────────────────────────────────────────────────────────────────
bold "3. Install"
if [ -f pnpm-lock.yaml ]; then PM="pnpm add"
elif [ -f yarn.lock ]; then PM="yarn add"
elif [ -f bun.lockb ] || [ -f bun.lock ]; then PM="bun add"
else PM="npm install"; fi
note "$PM $PACKAGE"
$PM "$PACKAGE" || fail "the install failed (see above)."
ok "Installed $PACKAGE."

# ── 4. Styles ─────────────────────────────────────────────────────────────────────────────────────────────────
bold "4. Styles"
CSS=""
for f in app/globals.css src/app/globals.css styles/globals.css src/styles/globals.css src/index.css src/styles.css app/global.css; do
  if [ -f "$f" ] && grep -q '@import "tailwindcss"' "$f"; then CSS="$f"; break; fi
done
if [ -z "$CSS" ]; then
  warn "Couldn't find the global CSS with @import \"tailwindcss\". Add this line after it yourself:"
  note "@import \"$PACKAGE/styles.css\";"
elif grep -q "$PACKAGE/styles.css" "$CSS"; then
  ok "$CSS already imports the styles."
else
  tmp="$(mktemp)"
  awk -v line="@import \"$PACKAGE/styles.css\";" '{ print } !done && /@import "tailwindcss"/ { print line; done = 1 }' "$CSS" >"$tmp"
  cat "$tmp" >"$CSS"
  rm -f "$tmp"
  ok "Added the styles import to $CSS."
fi

# ── 5. Instructions for AI agents ─────────────────────────────────────────────────────────────────────────────
bold "5. Instructions for AI agents"
if [ -f AGENTS.md ]; then DOC="AGENTS.md"; elif [ -f CLAUDE.md ]; then DOC="CLAUDE.md"; else DOC="AGENTS.md"; fi
if [ -f "$DOC" ] && grep -q "$MARKER" "$DOC"; then
  ok "$DOC already has them."
else
  [ -f "$DOC" ] && [ -n "$(tail -c 1 "$DOC")" ] && printf '\n' >>"$DOC"
  cat >>"$DOC" <<EOF

$MARKER
## Studio Kit

Build UI only from \`$PACKAGE\` (components) and \`$PACKAGE/icons\` (icons), with its token classes.
Every token, its light and dark value and when to use it: \`node_modules/$PACKAGE/dist/DESIGN.md\`.
No hex codes, no Tailwind palette classes (\`bg-blue-500\`), no other icon packages. Dark mode: \`data-theme="dark"\`.
What each component is for and every prop: $SITE/llms.txt (one page per component, e.g. $SITE/llms/button.md).
EOF
  ok "Added them to $DOC."
fi

# ── Done ──────────────────────────────────────────────────────────────────────────────────────────────────────
printf '\n'
bold "Done."
note "Use it:  import { Button } from \"$PACKAGE\";"
note "Deploying on Vercel? Add NPM_TOKEN (the same token) in the project's Settings → Environment Variables."
note "Commit .npmrc, package.json, the lockfile, your CSS and $DOC."
printf '\n'
