/**
 * Questudy / チーム20
 * 企画書 5.1 に基づく主担当: D 戸倉 大貴
 * 担当領域: 記録・保存・統合
 * このファイルの役割: 学習記録、週間グラフ、連続日数、設定の表示
 * 担当区分を示すコメントであり、個々の変更の執筆者を示すものではありません。
 */

import { expNeeded } from '../utils/game.js'
import { titleForLevel } from '../utils/titles.js'
import { PageHead } from './Common.jsx'

export default function Status({ data, streak, week, onToggleDemo, onReset }) {
  const needed = expNeeded(data.player.level)
  const progress = Math.min(100, data.player.exp / needed * 100)
  const max = Math.max(30, ...week.map(d => d.minutes))
  function reset() { if (confirm(data.settings.demoMode ? 'デモ用の記録だけを初期化しますか？通常の記録は残ります。' : '通常の学習記録を削除して最初から始めますか？')) onReset() }
  return <div className="page fade-in"><PageHead eyebrow="ADVENTURE LOG" title="学習記録" copy="積み上げた努力を振り返ろう。"/><section className="status-hero"><div className="big-avatar">⚔</div><div><span>LEVEL {data.player.level}　｜　{titleForLevel(data.player.level)}</span><h2>{data.player.name}</h2><div className="progress"><i style={{width:`${progress}%`}}/></div><small>{data.player.exp} / {needed} EXP</small></div></section><div className="status-grid"><div><span>総学習時間</span><strong>{data.player.totalMinutes}<small>分</small></strong></div><div><span>達成クエスト</span><strong>{data.cleared}<small>件</small></strong></div><div><span>連続学習</span><strong>{streak}<small>日</small></strong></div></div>
    <section className="panel weekly-panel"><div className="section-title compact"><div><span className="eyebrow">THIS WEEK</span><h2>今週の学習時間</h2></div><strong>{week.reduce((s,d)=>s+d.minutes,0)}<small> MIN</small></strong></div><div className="bars">{week.map(d=><div key={d.key}><b>{d.minutes||''}</b><i className={d.today?'today':''} style={{height:`${Math.max(4,d.minutes/max*100)}%`}}/><span>{d.label}</span></div>)}</div></section>
    <section className="history"><h2>最近の学習</h2>{data.history.length?data.history.map(h=><div key={h.id}><span>{new Date(h.completedAt).toLocaleDateString('ja-JP')}</span><strong>{h.title}</strong><b>{h.minutes}分</b></div>):<p>クエストを完了すると、ここに記録されます。</p>}</section>
    <section className="settings-panel"><div><h2>発表デモモード</h2><p>通常学習とは別のデータで、タイマーを待たずに発表デモを体験できます。</p></div><button className={`switch ${data.settings.demoMode?'on':''}`} onClick={onToggleDemo}>{data.settings.demoMode?'ON':'OFF'}</button></section><button className="reset-button" onClick={reset}>{data.settings.demoMode ? 'デモデータをリセット' : '通常データをリセット'}</button>
  </div>
}
