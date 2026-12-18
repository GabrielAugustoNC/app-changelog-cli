import type { ChangelogOptions, CommitType, ParsedCommit } from './types'

interface Section {
  emoji: string
  label: string
  types: CommitType[]
}

const SECTIONS: Section[] = [
  { emoji: '💥', label: 'Breaking Changes', types: []                         },
  { emoji: '✨', label: 'Features',          types: ['feat']                   },
  { emoji: '🐛', label: 'Bug Fixes',         types: ['fix']                    },
  { emoji: '⚡', label: 'Performance',       types: ['perf']                   },
  { emoji: '♻️', label: 'Refactoring',       types: ['refactor']               },
  { emoji: '📚', label: 'Documentation',     types: ['docs']                   },
  { emoji: '🧪', label: 'Tests',             types: ['test']                   },
  { emoji: '🔧', label: 'Chores',            types: ['chore', 'build', 'ci']   },
  { emoji: '↩️', label: 'Reverts',           types: ['revert']                 },
  { emoji: '🎨', label: 'Style',             types: ['style']                  },
  { emoji: '📦', label: 'Other',             types: ['other']                  },
]

function commitLine(c: ParsedCommit, repoUrl?: string): string {
  const scope = c.scope ? `**${c.scope}:** ` : ''
  const hash  = repoUrl
    ? `[\`${c.hash}\`](${repoUrl}/commit/${c.hash})`
    : `\`${c.hash}\``
  return `- ${scope}${c.subject} (${hash})`
}

export function render(commits: ParsedCommit[], opts: ChangelogOptions): string {
  const { title, repoUrl, noEmoji } = opts
  const date  = new Date().toISOString().slice(0, 10)
  const lines: string[] = []

  lines.push(`## ${title ?? date}`)
  lines.push('')

  const breaking = commits.filter(c => c.breaking)

  if (breaking.length) {
    const icon = noEmoji ? '' : '💥 '
    lines.push(`### ${icon}Breaking Changes`)
    breaking.forEach(c => lines.push(commitLine(c, repoUrl)))
    lines.push('')
  }

  for (const section of SECTIONS) {
    if (section.label === 'Breaking Changes') continue

    const matched = commits.filter(
      c => !c.breaking && section.types.includes(c.type)
    )
    if (!matched.length) continue

    const icon = noEmoji ? '' : `${section.emoji} `
    lines.push(`### ${icon}${section.label}`)
    matched.forEach(c => lines.push(commitLine(c, repoUrl)))
    lines.push('')
  }

  if (lines[lines.length - 1] === '') lines.pop()
  return lines.join('\n')
}
