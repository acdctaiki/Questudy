/**
 * Questudy / チーム20
 * 企画書 5.1 に基づく主担当: B 佐藤 一樹
 * 担当領域: タイマー・完了処理
 * このファイルの役割: タイマーの進行・一時停止・復元・完了通知
 * 担当区分を示すコメントであり、個々の変更の執筆者を示すものではありません。
 */

import { useEffect, useRef, useState } from 'react'
import { loadTimer, saveTimer } from '../utils/storage.js'

const remainingFrom = timer => timer?.running && timer.endAt ? Math.max(0, Math.ceil((timer.endAt - Date.now()) / 1000)) : (timer?.remaining || 0)

export default function usePersistentTimer(onComplete) {
  const [timer, setTimer] = useState(() => {
    const saved = loadTimer()
    return saved ? { ...saved, remaining: remainingFrom(saved) } : null
  })
  const completed = useRef(false)
  const completeRef = useRef(onComplete)
  completeRef.current = onComplete
  useEffect(() => saveTimer(timer), [timer])
  useEffect(() => {
    if (!timer?.running) return
    const tick = () => {
      setTimer(current => current ? { ...current, remaining: remainingFrom(current) } : null)
    }
    tick()
    const id = setInterval(tick, 500)
    return () => clearInterval(id)
  }, [timer?.running, timer?.endAt])
  useEffect(() => {
    if (timer?.running && timer.remaining <= 0 && !completed.current) {
      completed.current = true
      const quest = timer.quest
      setTimer(null)
      completeRef.current(quest)
    }
  }, [timer?.remaining, timer?.running])

  function prepare(quest) {
    if (timer) return
    completed.current = false
    setTimer({ quest, remaining: quest.minutes * 60, running: false, endAt: null })
  }
  function toggle() {
    setTimer(current => {
      if (!current) return null
      if (current.running) return { ...current, running: false, remaining: remainingFrom(current), endAt: null }
      return { ...current, running: true, endAt: Date.now() + current.remaining * 1000 }
    })
  }
  function cancel() { setTimer(null); completed.current = false }
  function demoFinish() {
    if (!timer || completed.current) return
    completed.current = true
    const quest = timer.quest
    setTimer(null)
    completeRef.current(quest)
  }
  return { timer, prepare, toggle, cancel, demoFinish }
}
