/**
 * Questudy / チーム20
 * 企画書 5.1 に基づく主担当: C 吉永 慎太郎
 * 担当領域: 成長・バトル
 * このファイルの役割: EXP・レベル・バトル力・敵の計算（学習集計などDとの連携処理も含む）
 * 担当区分を示すコメントであり、個々の変更の執筆者を示すものではありません。
 */

// Questudy: ゲームの基本計算と無限に続く章の生成。
// 既存のレベル・経験値仕様は変更しないため、保存済みデータを引き継げます。
export const expNeeded = level => 50 + level * 25
export const rewardPower = minutes => Math.max(1, Math.ceil(minutes / 5))

export function applyExperience(level, exp, gained) {
  let nextLevel = level
  let nextExp = exp + gained
  while (nextExp >= expNeeded(nextLevel)) {
    nextExp -= expNeeded(nextLevel)
    nextLevel += 1
  }
  return { level: nextLevel, exp: nextExp, levelUp: nextLevel > level }
}

// 最初の4体は従来の名前を維持。以後8種類の敵を繰り返しつつ変化させます。
const ENEMIES = [
  { name: '怠惰のスライム', type: 'slime', symbol: '◉', accent: '#9f84ff', advice: 'まず5分だけ取りかかってみよう' },
  { name: '誘惑のゴーレム', type: 'golem', symbol: '♜', accent: '#6aa6ff', advice: '気が散るものを少し遠ざけよう' },
  { name: '先延ばしの竜', type: 'dragon', symbol: '♞', accent: '#ea827d', advice: '今日の一歩が未来の余裕になる' },
  { name: '無気力の魔王', type: 'demon', symbol: '♛', accent: '#e9bb67', advice: '続けてきたことが最大の力だ' },
  { name: '通知のミミック', type: 'mimic', symbol: '◆', accent: '#65d4d3', advice: '通知を閉じて学習に集中しよう' },
  { name: '不安の亡霊', type: 'wraith', symbol: '☾', accent: '#c9a7f8', advice: '完璧でなくても進めばいい' },
  { name: '焦燥の獣', type: 'beast', symbol: '✥', accent: '#ed9e73', advice: '自分のペースで一歩ずつ' },
  { name: '思考停止の番人', type: 'guardian', symbol: '✦', accent: '#91b7ed', advice: '少しずつ考えれば道が開ける' },
]
const REGIONS = [
  { name: 'はじまりの草原', accent: '#91c7a6' },
  { name: '誘惑の街', accent: '#91b6ff' },
  { name: '先延ばしの洞窟', accent: '#e4a57c' },
  { name: '無気力の城', accent: '#c7a0e8' },
  { name: '新たな学びの森', accent: '#8fcabb' },
  { name: '試練の塔', accent: '#e7c27e' },
]
const EPITHETS = ['', '覚醒した', '深淵の', '星を纏う', '伝説の']
const VARIANT_COLORS = ['#90d2ea', '#d9abf1', '#edb47e', '#82d1ac']

export function chapterFor(id) {
  const chapter = Math.floor((Math.max(1, id) - 1) / 4) + 1
  const region = REGIONS[(chapter - 1) % REGIONS.length]
  const lap = Math.floor((chapter - 1) / REGIONS.length) + 1
  return {
    number: chapter,
    name: region.name,
    accent: region.accent,
    lap,
    label: `第${chapter}章　${region.name}`,
    progress: ((Math.max(1, id) - 1) % 4) + 1,
  }
}

export function enemyPresentation(id) {
  const safeId = Math.max(1, Number(id) || 1)
  const template = ENEMIES[(safeId - 1) % ENEMIES.length]
  const loop = Math.floor((safeId - 1) / ENEMIES.length)
  const epithet = EPITHETS[Math.min(loop, EPITHETS.length - 1)]
  const isBoss = safeId % 4 === 0
  return {
    ...template,
    accent: loop ? VARIANT_COLORS[(loop + (safeId - 1) % ENEMIES.length - 1) % VARIANT_COLORS.length] : template.accent,
    name: epithet ? `${epithet}${template.name}` : template.name,
    isBoss,
    variant: loop % 5,
    chapter: chapterFor(safeId),
  }
}

// HPは強さと連動。敵IDに比例して無限増加させず、必要攻撃回数をおおむね一定に保ちます。
// レベルアップしても敵が一撃で終わったり、逆に際限なく硬くなったりしない設計。
export function enemyFor(id, defeated = 0, playerLevel = 1) {
  const safeId = Math.max(1, Math.floor(Number(id) || 1))
  const level = Math.max(1, Math.floor(Number(playerLevel) || 1))
  const meta = enemyPresentation(safeId)
  const targetHits = meta.isBoss ? 7 : 4 + ((safeId - 1) % 3)
  const maxHp = (10 + level * 2) * targetHits
  return {
    id: safeId,
    name: meta.name,
    symbol: meta.symbol,
    type: meta.type,
    hp: maxHp,
    maxHp,
    defeated,
  }
}

// 対象のHPを超える分のバトル力を失わない、攻撃の共通計算。
export function resolveAttack(player, enemy, requestedHits = 1) {
  if (!player || !enemy || player.power <= 0 || enemy.hp <= 0) return null
  const perHit = 10 + player.level * 2
  const maxHits = requestedHits === 3 ? 3 : 1
  const hits = Math.min(maxHits, player.power, Math.ceil(enemy.hp / perHit))
  if (hits <= 0) return null
  const damage = Math.min(enemy.hp, hits * perHit)
  const defeated = damage >= enemy.hp
  return {
    event: { damage, defeated, hits, name: enemyPresentation(enemy.id).name },
    player: { ...player, power: player.power - hits },
    enemy: defeated
      ? enemyFor(enemy.id + 1, enemy.defeated + 1, player.level)
      : { ...enemy, hp: enemy.hp - damage },
  }
}

export function localDateKey(value = new Date()) {
  const d = new Date(value)
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function calculateStreak(history) {
  const dates = new Set(history.map(h => h.dateKey || localDateKey(h.completedAt)))
  let cursor = new Date()
  if (!dates.has(localDateKey(cursor))) cursor.setDate(cursor.getDate() - 1)
  let streak = 0
  while (dates.has(localDateKey(cursor))) {
    streak += 1
    cursor.setDate(cursor.getDate() - 1)
  }
  return streak
}

export function weeklyStats(history) {
  const today = new Date()
  const monday = new Date(today)
  const day = (today.getDay() + 6) % 7
  monday.setHours(0, 0, 0, 0)
  monday.setDate(today.getDate() - day)
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(monday)
    date.setDate(monday.getDate() + index)
    const key = localDateKey(date)
    const minutes = history.filter(h => (h.dateKey || localDateKey(h.completedAt)) === key).reduce((sum, h) => sum + h.minutes, 0)
    return { label: ['月','火','水','木','金','土','日'][index], key, minutes, today: key === localDateKey() }
  })
}
