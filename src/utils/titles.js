// レベルに応じて変化する称号。保存領域を増やさず、既存ユーザーにも適用できます。
const TITLE_MILESTONES = [
  { level: 1, title: 'はじまりの学徒' },
  { level: 2, title: '一歩を重ねる者' },
  { level: 5, title: '努力を重ねる冒険者' },
  { level: 10, title: '学びを続ける探究者' },
  { level: 20, title: '習慣を力に変える者' },
  { level: 35, title: '知の道を拓く者' },
  { level: 50, title: '終わらない冒険者' },
]

export function titleForLevel(level) {
  return [...TITLE_MILESTONES].reverse().find(item => level >= item.level)?.title ?? TITLE_MILESTONES[0].title
}

export function nextTitleMilestone(level) {
  return TITLE_MILESTONES.find(item => item.level > level) ?? null
}
