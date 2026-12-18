# 📝 Changelog CLI

> A CLI tool that reads your git history and generates a grouped `CHANGELOG.md` from [Conventional Commits](https://www.conventionalcommits.org/) — built with **Node.js** and **TypeScript**, with the support of **Claude AI (Anthropic)**.

---

## About

**Changelog CLI** was built as a focused exercise in CLI tooling with Node.js and TypeScript. Most changelog generators are coupled to full release workflows — versioning, tagging, publishing. This one does one thing: read commits, parse them, write Markdown.

The goal was to understand `git log` output parsing, regex-based commit parsing, and how to ship a clean npm package with a programmatic API alongside the CLI.

---

## Tech Stack

| Layer | Stack |
|---|---|
| Runtime | Node.js 20 · TypeScript |
| CLI framework | Commander |
| Git integration | `child_process.execSync` · `git log` |
| Output | Markdown — emoji sections, clickable commit links |
| Distribution | npm package · `bin` entry point |

---

## Features

- 📋 Groups commits by type: Features, Bug Fixes, Performance, Refactoring, and more
- 💥 Breaking changes always listed first (commits with `!`)
- 🔗 Optional clickable commit links (GitHub, GitLab, Bitbucket)
- 📅 Defaults to commits since the latest git tag
- ➕ `--prepend` to append new entries to an existing `CHANGELOG.md`
- 🖨️ `--stdout` to pipe output into CI pipelines
- 🔇 `--no-emoji` for plain-text headers
- 📦 Programmatic API for use in scripts and other tools

---

## Getting Started

```bash
# Install globally
npm install -g @gabrielaugustonc/changelog-cli

# Or run without installing
npx @gabrielaugustonc/changelog-cli
```

```bash
# Most common: generate from the latest tag to HEAD
changelog-cli

# Set a release title and add commit links
changelog-cli --title "v1.2.0" --repo-url https://github.com/user/repo

# Prepend to an existing file
changelog-cli --title "v1.2.0" --prepend

# Print to stdout (CI pipelines)
changelog-cli --stdout
```

---

## Options

| Flag | Description | Default |
|---|---|---|
| `-f, --from <ref>` | Start ref: tag, commit or branch | Latest git tag |
| `-t, --to <ref>` | End ref | `HEAD` |
| `-o, --output <file>` | Output file path | `CHANGELOG.md` |
| `-T, --title <name>` | Section heading (e.g. `v1.2.0`) | Current date |
| `-r, --repo-url <url>` | Base URL for commit links | — |
| `--no-emoji` | Plain headers | Emoji enabled |
| `--prepend` | Prepend to existing file | Overwrite |
| `--stdout` | Print to stdout | — |

---

## Commit Format

Follows [Conventional Commits](https://www.conventionalcommits.org/):

```
feat(auth): add refresh token rotation
fix: handle null response from payment API
feat!: drop Node 16 support
```

| Commit type | Section |
|---|---|
| `feat` | ✨ Features |
| `fix` | 🐛 Bug Fixes |
| `perf` | ⚡ Performance |
| `refactor` | ♻️ Refactoring |
| `docs` | 📚 Documentation |
| `test` | 🧪 Tests |
| `chore` / `build` / `ci` | 🔧 Chores |
| `revert` | ↩️ Reverts |
| `style` | 🎨 Style |
| Commits with `!` | 💥 Breaking Changes |

---

## Example Output

```markdown
## v1.2.0

### ✨ Features
- **auth:** add refresh token rotation (`a1b2c3d`)
- support dark mode (`e4f5a6b`)

### 🐛 Bug Fixes
- handle null response from payment API (`7c8d9e0`)

### 🔧 Chores
- update dependencies (`1f2a3b4`)
```

---

## Programmatic API

```ts
import { generateChangelog } from '@gabrielaugustonc/changelog-cli'

const markdown = generateChangelog({
  from:    'v1.0.0',
  to:      'HEAD',
  title:   'v1.1.0',
  repoUrl: 'https://github.com/user/repo',
})

console.log(markdown)
```

---

## Built with AI Support

This project was built with **Claude Code** by [Anthropic](https://anthropic.com) as a study object. Claude acted as:

- 🏗️ **Architect** — defining the parser/renderer split and the programmatic API shape
- ⚡ **Pair programmer** — generating the git integration, regex parser and Markdown renderer
- 🐛 **Debugger** — diagnosing `execSync` encoding issues and commander option conflicts

---

## Project Structure

```
changelog-cli/
└── src/
    ├── cli.ts       # CLI entry point (commander)
    ├── index.ts     # programmatic API — generateChangelog()
    ├── git.ts       # git log execution and output splitting
    ├── parser.ts    # Conventional Commits regex → ParsedCommit
    ├── renderer.ts  # section grouping and Markdown output
    └── types.ts     # shared TypeScript types
```

```bash
# Development
npm install
npm run build   # compile TypeScript → dist/
npm run lint    # type-check without emitting
```
