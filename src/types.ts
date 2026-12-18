export type CommitType =
  | 'feat'
  | 'fix'
  | 'docs'
  | 'style'
  | 'refactor'
  | 'perf'
  | 'test'
  | 'chore'
  | 'build'
  | 'ci'
  | 'revert'
  | 'other'

export interface ParsedCommit {
  hash: string
  type: CommitType
  scope?: string
  breaking: boolean
  subject: string
  raw: string
  date: string
  author: string
}

export interface ChangelogOptions {
  from?: string        // git ref (tag, commit, branch)
  to?: string          // git ref, default: HEAD
  output?: string      // file path, default: CHANGELOG.md
  title?: string       // release title / version
  repoUrl?: string     // e.g. https://github.com/user/repo — enables commit links
  noEmoji?: boolean
}
