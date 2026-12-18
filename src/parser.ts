import type { CommitType, ParsedCommit } from './types'

const FIELD_SEP = '\x1f'

// Conventional commit pattern: type(scope)!: subject
const CC_REGEX = /^(?<type>\w+)(?:\((?<scope>[^)]+)\))?(?<breaking>!)?:\s*(?<subject>.+)$/

const TYPE_MAP: Record<string, CommitType> = {
  feat:     'feat',
  fix:      'fix',
  docs:     'docs',
  style:    'style',
  refactor: 'refactor',
  perf:     'perf',
  test:     'test',
  chore:    'chore',
  build:    'build',
  ci:       'ci',
  revert:   'revert',
}

export function parseCommit(raw: string): ParsedCommit {
  const [hash = '', date = '', author = '', ...rest] = raw.split(FIELD_SEP)
  const message = rest.join(FIELD_SEP).trim()
  const match = CC_REGEX.exec(message)

  if (!match?.groups) {
    return {
      hash: hash.slice(0, 7),
      type: 'other',
      breaking: false,
      subject: message || raw,
      raw,
      date,
      author,
    }
  }

  const { type, scope, breaking, subject } = match.groups

  return {
    hash: hash.slice(0, 7),
    type: TYPE_MAP[type] ?? 'other',
    scope,
    breaking: Boolean(breaking),
    subject: subject.trim(),
    raw,
    date,
    author,
  }
}
