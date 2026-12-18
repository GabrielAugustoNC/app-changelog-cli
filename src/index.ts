import { getRawCommits, getLatestTag } from './git'
import { parseCommit } from './parser'
import { render } from './renderer'
import type { ChangelogOptions } from './types'

export function generateChangelog(opts: ChangelogOptions = {}): string {
  const from = opts.from ?? getLatestTag()
  const raw  = getRawCommits(from, opts.to ?? 'HEAD')

  if (!raw.length) {
    return `## ${opts.title ?? 'Changelog'}\n\nNo commits found in the specified range.`
  }

  const commits = raw.map(parseCommit)
  return render(commits, opts)
}

export type { ChangelogOptions, ParsedCommit } from './types'
