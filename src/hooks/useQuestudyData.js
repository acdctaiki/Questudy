import { useEffect, useMemo, useState } from 'react'
import { applyExperience, calculateStreak, localDateKey, resolveAttack, rewardPower, weeklyStats } from '../utils/game.js'
import { DATA_KEY, freshData, loadData, saveData } from '../utils/storage.js'

export default function useQuestudyData() {
  const [data, setData] = useState(loadData)
  useEffect(() => saveData(data), [data])

  const derived = useMemo(() => ({ streak: calculateStreak(data.history), week: weeklyStats(data.history) }), [data.history])

  function onboard(name) {
    setData({ ...freshData, onboarded: true, player: { ...freshData.player, name: name.trim() || '駆け出しの学徒' }, quests: [{ id: crypto.randomUUID(), title: '最初の15分に集中する', category: 'チュートリアル', minutes: 15, exp: 15 }] })
  }
  function saveQuest(input) {
    const quest = { ...input, title: input.title.trim(), minutes: Number(input.minutes), exp: Number(input.minutes) }
    setData(d => quest.id ? { ...d, quests: d.quests.map(q => q.id === quest.id ? quest : q) } : { ...d, quests: [...d.quests, { ...quest, id: crypto.randomUUID() }] })
  }
  function deleteQuest(id) { setData(d => ({ ...d, quests: d.quests.filter(q => q.id !== id) })) }
  function completeQuest(quest) {
    const growth = applyExperience(data.player.level, data.player.exp, quest.exp)
    const power = rewardPower(quest.minutes)
    // 完了したクエストを含めた実績を結果画面に渡す。累計は保存済みデータと同じ値を表示。
    const outcome = {
      quest,
      power,
      ...growth,
      previousLevel: data.player.level,
      totalMinutes: data.player.totalMinutes + quest.minutes,
      totalQuests: data.cleared + 1,
    }
    setData(d => {
      return { ...d,
        player: { ...d.player, level: growth.level, exp: growth.exp, totalMinutes: d.player.totalMinutes + quest.minutes, power: d.player.power + power },
        quests: d.quests.filter(q => q.id !== quest.id),
        cleared: d.cleared + 1,
        history: [{ id: crypto.randomUUID(), title: quest.title, category: quest.category, minutes: quest.minutes, completedAt: new Date().toISOString(), dateKey: localDateKey() }, ...d.history].slice(0, 100),
      }
    })
    return outcome
  }
  // バトル計算はゲームロジック側の純粋関数に一本化して二重消費を防ぎます。
  function attack(requestedHits = 1) {
    const outcome = resolveAttack(data.player, data.enemy, requestedHits)
    if (!outcome) return null
    setData(current => {
      const next = resolveAttack(current.player, current.enemy, requestedHits)
      return next ? { ...current, player: next.player, enemy: next.enemy } : current
    })
    return outcome.event
  }
  function toggleDemoMode() { setData(d => ({ ...d, settings: { ...d.settings, demoMode: !d.settings.demoMode } })) }
  function reset() { localStorage.removeItem(DATA_KEY); localStorage.removeItem('questudy-v2-state'); setData(freshData) }
  return { data, setData, derived, onboard, saveQuest, deleteQuest, completeQuest, attack, toggleDemoMode, reset }
}
