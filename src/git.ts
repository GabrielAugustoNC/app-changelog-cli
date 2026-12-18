import { execSync } from 'child_process'

const LOG_SEP = '---COMMIT---'
const FIELD_SEP = '\x1f'

export function getRawCommits(from?: string, to = 'HEAD'): string[] {
  const range = from ? `${from}..${to}` : to
  const format = [`%H`, `%ad`, `%an`, `%s`].join(FIELD_SEP)

  try {
    const out = execSync(
      `git log ${range} --date=short --format="${format}${LOG_SEP}"`,
      { encoding: 'utf8' }
    )
    return out
      .split(LOG_SEP)
      .map(l => l.trim())
      .filter(Boolean)
  } catch {
    throw new Error(
      `git log failed. Make sure you are inside a git repository and the ref "${range}" is valid.`
    )
  }
}

export function getLatestTag(): string | undefined {
  try {
    return execSync('git describe --tags --abbrev=0', { encoding: 'utf8' }).trim()
  } catch {
    return undefined
  }
}
