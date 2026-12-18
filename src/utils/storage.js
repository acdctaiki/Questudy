/**
 * Questudy / チーム20
 * 企画書 5.1 に基づく主担当: D 戸倉 大貴
 * 担当領域: 記録・保存・統合
 * このファイルの役割: LocalStorageへの保存・読込と旧データの移行
 * 担当区分を示すコメントであり、個々の変更の執筆者を示すものではありません。
 */

import { enemyFor, localDateKey } from './game.js'

export const DATA_KEY = 'questudy-v3-state'
export const TIMER_KEY = 'questudy-v3-timer'
export const DEMO_DATA_KEY = 'questudy-v3-demo-state'
const MODE_KEY = 'questudy-v3-mode'

export const freshData = {
  onboarded: false,
  player: { name: '', level: 1, exp: 0, totalMinutes: 0, power: 0 },
  quests: [],
  cleared: 0,
  history: [],
  enemy: enemyFor(1),
  settings: { demoMode: false },
}

function migrateV2(old) {
  if (!old || typeof old !== 'object' || !old.player || typeof old.player !== 'object') return null
  const quests = Array.isArray(old.quests) ? old.quests : []
  const history = Array.isArray(old.history) ? old.history : []
  const enemyId = Math.max(1, Number(old.enemy?.id) || 1)
  return {
    ...freshData,
    ...old,
    player: { ...freshData.player, ...old.player },
    quests,
    enemy: { ...enemyFor(enemyId, Number(old.enemy?.defeated) || 0), ...(old.enemy || {}), id: enemyId },
    history: history.filter(Boolean).map(h => ({ ...h, completedAt: h.completedAt || new Date().toISOString(), dateKey: h.dateKey || localDateKey() })),
    settings: { ...freshData.settings, ...(old.settings || {}) },
  }
}

// 通常学習と発表デモは別の保存キーを使用し、経験値や履歴を混ぜない。
function readStored(key) {
  try { return migrateV2(JSON.parse(localStorage.getItem(key))) } catch { return null }
}

export function loadModeData(demoMode) {
  const saved = demoMode
    ? readStored(DEMO_DATA_KEY)
    : (readStored(DATA_KEY) || readStored('questudy-v2-state'))
  const initial = demoMode
    ? { ...freshData, onboarded: true, player: { ...freshData.player, name: 'デモ冒険者' } }
    : freshData
  const data = saved || initial
  return { ...data, settings: { ...data.settings, demoMode } }
}

export function loadData() {
  let demoMode = false
  try { demoMode = localStorage.getItem(MODE_KEY) === 'demo' } catch { /* 通常モードを使用 */ }
  return loadModeData(demoMode)
}

export function saveData(data) {
  try {
    const demoMode = data.settings.demoMode
    localStorage.setItem(demoMode ? DEMO_DATA_KEY : DATA_KEY, JSON.stringify(data))
    localStorage.setItem(MODE_KEY, demoMode ? 'demo' : 'normal')
  } catch { /* 保存できない環境でも表示は続ける */ }
}

export function resetModeData(demoMode) {
  try {
    localStorage.removeItem(demoMode ? DEMO_DATA_KEY : DATA_KEY)
    if (!demoMode) localStorage.removeItem('questudy-v2-state')
  } catch { /* 表示の初期化は続ける */ }
  // 初期化対象は現在のモードだけ。反対側の記録は残す。
  const initial = demoMode
    ? { ...freshData, onboarded: true, player: { ...freshData.player, name: 'デモ冒険者' } }
    : freshData
  return { ...initial, settings: { ...initial.settings, demoMode } }
}
export function loadTimer() {
  try {
    const timer = JSON.parse(localStorage.getItem(TIMER_KEY))
    return timer && typeof timer === 'object' && timer.quest && Number.isFinite(Number(timer.remaining)) ? timer : null
  } catch { return null }
}
export function saveTimer(timer) {
  try { timer ? localStorage.setItem(TIMER_KEY, JSON.stringify(timer)) : localStorage.removeItem(TIMER_KEY) } catch { /* 表示を優先 */ }
}
