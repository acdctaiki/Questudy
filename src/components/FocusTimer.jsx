/**
 * Questudy / チーム20
 * 企画書 5.1 に基づく主担当: B 佐藤 一樹
 * 担当領域: タイマー・完了処理
 * このファイルの役割: 残り時間の表示、一時停止・中断・デモ完了操作
 * 担当区分を示すコメントであり、個々の変更の執筆者を示すものではありません。
 */

// 進捗に合わせて静かに表示する。音やポップアップは使わない。
function encouragement(ratio) {
  if (ratio >= .9) return 'あと少し。最後まで自分のペースで。'
  if (ratio >= .75) return '積み重ねた時間が、君の力になる。'
  if (ratio >= .5) return '折り返し地点。ここまで集中できた自分を認めよう。'
  if (ratio >= .25) return 'いいスタート。この調子で一歩ずつ。'
  return 'まずは目の前の一つに集中しよう。'
}

export default function FocusTimer({ timer, onToggle, onCancel, onDemoFinish, demoMode }) {
  const total = timer.quest.minutes * 60
  const ratio = Math.max(0, Math.min(1, (total - timer.remaining) / total))
  const progress = ratio * 360
  const format = n => `${String(Math.floor(n/60)).padStart(2,'0')}:${String(n%60).padStart(2,'0')}`
  function cancel() { if (confirm('このクエストを中断しますか？経過時間は記録されません。')) onCancel() }
  return <div className="page timer-page fade-in"><span className="eyebrow">FOCUS QUEST</span><h2>{timer.quest.title}</h2><p>この時間だけ、ひとつのことに集中しよう。再読み込みしてもタイマーは続きます。</p><div className="timer-ring" style={{'--progress':`${progress}deg`}}><div><small>残り時間</small><strong>{format(timer.remaining)}</strong><span>{timer.running?'FOCUSING':'PAUSED'}</span></div></div><div className="focus-encouragement"><small>✦ 冒険者へのメッセージ</small><p>{encouragement(ratio)}</p><span>クエスト進行率 {Math.floor(ratio * 100)}%</span></div><div className="timer-actions"><button className="secondary" onClick={cancel}>中断</button><button className="primary timer-toggle" onClick={onToggle}>{timer.running?'一時停止':timer.remaining===total?'開始する':'再開する'}</button></div>{demoMode&&<button className="demo-complete" onClick={onDemoFinish}>発表デモ用：完了にする（通常記録には反映されません）</button>}</div>
}
