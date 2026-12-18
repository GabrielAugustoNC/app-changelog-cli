#!/usr/bin/env node

import { writeFileSync, readFileSync, existsSync } from 'fs'
import { resolve } from 'path'
import { program } from 'commander'
import { generateChangelog } from './index'

program
  .name('changelog-cli')
  .description('Generate a CHANGELOG.md from git commit history.')
  .version('1.0.0')
  .option('-f, --from <ref>',    'Start ref (tag, commit or branch). Defaults to latest tag.')
  .option('-t, --to <ref>',      'End ref. Default: HEAD')
  .option('-o, --output <file>', 'Output file. Default: CHANGELOG.md')
  .option('-T, --title <name>',  'Release title or version (e.g. v1.2.0)')
  .option('-r, --repo-url <url>', 'Repository URL to generate commit links')
  .option('--no-emoji',          'Disable emoji in section headers')
  .option('--prepend',           'Prepend to existing file instead of overwriting')
  .option('--stdout',            'Print to stdout instead of writing a file')
  .parse()

const opts = program.opts<{
  from?: string
  to?: string
  output?: string
  title?: string
  repoUrl?: string
  emoji: boolean
  prepend: boolean
  stdout: boolean
}>()

try {
  const content = generateChangelog({
    from:    opts.from,
    to:      opts.to,
    title:   opts.title,
    repoUrl: opts.repoUrl,
    noEmoji: !opts.emoji,
  })

  if (opts.stdout) {
    process.stdout.write(content + '\n')
    process.exit(0)
  }

  const outFile = resolve(opts.output ?? 'CHANGELOG.md')

  if (opts.prepend && existsSync(outFile)) {
    const existing = readFileSync(outFile, 'utf8')
    writeFileSync(outFile, content + '\n\n' + existing, 'utf8')
  } else {
    writeFileSync(outFile, content + '\n', 'utf8')
  }

  console.log(`✅  Changelog written to ${outFile}`)
} catch (err) {
  console.error(`❌  ${err instanceof Error ? err.message : err}`)
  process.exit(1)
}
