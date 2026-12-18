# changelog-cli

> Generate a grouped `CHANGELOG.md` from your git history in one command.

Reads `git log`, parses each commit message against the [Conventional Commits](https://www.conventionalcommits.org/) spec, groups results by type and writes a formatted Markdown file. No config file needed. Works with any git repository.

---

## Why this exists

Most changelog tools are coupled to a full release workflow (tagging, versioning, publishing). This one does one thing: read commits, parse them, write Markdown. The output is predictable, the source is auditable, and it ships as a single npm package with four dependencies.

---

## Install

```bash
npm install -g @gabrielaugustonc/changelog-cli
```

Or run without installing:

```bash
npx @gabrielaugustonc/changelog-cli
```

---

## Usage

```bash
# Most common: generate from the latest tag to HEAD
changelog-cli

# Specific range
changelog-cli --from v1.0.0 --to v1.1.0

# Set a release title
changelog-cli --title "v1.2.0"

# Generate commit links for GitHub
changelog-cli --title "v1.2.0" --repo-url https://github.com/user/repo

# Prepend to an existing CHANGELOG.md instead of overwriting
changelog-cli --title "v1.2.0" --prepend

# Print to stdout (useful in CI pipelines)
changelog-cli --stdout
```

---

## Options

| Flag | Description | Default |
|---|---|---|
| `-f, --from <ref>` | Start ref: tag, commit hash or branch | Latest git tag |
| `-t, --to <ref>` | End ref | `HEAD` |
| `-o, --output <file>` | Output file path | `CHANGELOG.md` |
| `-T, --title <name>` | Release title shown as the section heading | Current date |
| `-r, --repo-url <url>` | Base repository URL — turns commit hashes into links | — |
| `--no-emoji` | Plain section headers without emoji | Emoji enabled |
| `--prepend` | Prepend new section to an existing file | Overwrite |
| `--stdout` | Print to stdout instead of writing a file | — |

---

## Commit format

Follows [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>)!: <subject>
```

Examples:

```
feat(auth): add refresh token rotation
fix: handle null response from payment API
docs: update environment variable table
feat!: drop Node 16 support
```

The `!` after the type (or scope) marks a breaking change. Those commits are always listed first under **💥 Breaking Changes**, regardless of their type.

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
| Anything else | 📦 Other |

---

## Example output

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

With `--repo-url`, hashes become clickable links:

```markdown
- **auth:** add refresh token rotation ([`a1b2c3d`](https://github.com/user/repo/commit/a1b2c3d))
```

---

## Programmatic API

The core logic is exported separately from the CLI, so you can call it from scripts or other tools:

```ts
import { generateChangelog } from '@gabrielaugustonc/changelog-cli'

const markdown = generateChangelog({
  from:    'v1.0.0',
  to:      'HEAD',
  title:   'v1.1.0',
  repoUrl: 'https://github.com/user/repo',
  noEmoji: false,
})

console.log(markdown)
```

---

## Project structure

```
changelog-cli/
└── src/
    ├── cli.ts       # CLI entry point (commander)
    ├── index.ts     # programmatic API — generateChangelog()
    ├── git.ts       # git log execution and raw output parsing
    ├── parser.ts    # Conventional Commits regex, ParsedCommit mapping
    ├── renderer.ts  # section grouping and Markdown rendering
    └── types.ts     # shared TypeScript types
```

---

## Development

```bash
npm install
npm run build   # compile TypeScript → dist/
npm run dev     # run from source with ts-node
npm run lint    # type-check without emitting files
```
