/**
 * Questudy / チーム20
 * 企画書 5.1 に基づく主担当: B 佐藤 一樹
 * 担当領域: タイマー・完了処理
 * このファイルの役割: 学習完了結果と成長演出の表示（Cの担当領域とも連携）
 * 担当区分を示すコメントであり、個々の変更の執筆者を示すものではありません。
 */

import { nextTitleMilestone, titleForLevel } from '../utils/titles.js'
import './levelup.css'

const SPARKS = [
  ['7%', '18%', '0s'], ['20%', '7%', '.5s'], ['38%', '12%', '.9s'],
  ['82%', '10%', '1.2s'], ['94%', '28%', '.2s'], ['10%', '53%', '1.5s'],
  ['90%', '58%', '.7s'], ['21%', '80%', '1s'], ['75%', '85%', '.3s'],
  ['48%', '92%', '1.8s'], ['65%', '18%', '1.3s'], ['5%', '86%', '2s'],
]

function LevelUpExperience({ result, navigate }) {
  const previousLevel = result.previousLevel ?? Math.max(1, result.level - 1)
  const currentTitle = titleForLevel(result.level)
  const isNewTitle = currentTitle !== titleForLevel(previousLevel)
  const nextTitle = nextTitleMilestone(result.level)

  return (
    <section className="growth-scene" aria-labelledby="growth-heading">
      <div className="growth-orbit" aria-hidden="true" />
      <div className="growth-sparks" aria-hidden="true">
        {SPARKS.map(([left, top, delay], index) => (
          <i key={index} style={{ left, top, animationDelay: delay }} />
        ))}
      </div>
      <div className="growth-content">
        <p className="growth-overline">QUEST COMPLETE · 成長の瞬間</p>
        <p className="growth-intro">今日の一歩が、未来の自分をつくる。</p>
        <h1 id="growth-heading" className="growth-heading">LEVEL UP<span>!</span></h1>
        <div className="growth-levels" aria-label={`レベル${previousLevel}からレベル${result.level}へ`}>
          <span className="growth-level growth-level-before"><small>BEFORE</small><b>Lv. {previousLevel}</b></span>
          <span className="growth-level-arrow" aria-hidden="true">✦</span>
          <span className="growth-level growth-level-after"><small>NOW</small><b>Lv. {result.level}</b></span>
        </div>
        <div className="growth-emblem" aria-hidden="true"><span>✦</span></div>
        <h2 className="growth-message">昨日の自分を、超えていく。</h2>
        <p className="growth-copy">「{result.quest.title}」を達成。<br />{result.demoMode ? '発表用の模擬学習記録です。通常の学習記録には反映されません。' : 'この数字は、あなたが積み重ねた学習時間の記録です。'}</p>

        <dl className="growth-stats" aria-label="これまでの学習実績">
          <div><dt>今回の学習</dt><dd>+{result.quest.minutes}<small>分</small></dd></div>
          <div><dt>累計学習時間</dt><dd>{result.totalMinutes ?? result.quest.minutes}<small>分</small></dd></div>
          <div><dt>達成クエスト</dt><dd>{result.totalQuests ?? 1}<small>件</small></dd></div>
        </dl>

        <div className="growth-title-award">
          <span className="growth-title-icon" aria-hidden="true">✧</span>
          <div>
            <small>{isNewTitle ? 'NEW TITLE · 新しい称号を獲得！' : 'YOUR TITLE · 現在の称号'}</small>
            <strong>{currentTitle}</strong>
            {nextTitle && <span>次の称号は Lv.{nextTitle.level} で解放</span>}
          </div>
        </div>

        <div className="growth-rewards" aria-label="クエスト報酬">
          <span>獲得した経験値 <strong>+{result.quest.exp} EXP</strong></span>
          <span>獲得したバトル力 <strong>+{result.power}</strong></span>
        </div>
        <div className="result-buttons growth-actions">
          <button className="secondary" onClick={() => navigate('home')}>ホームに戻る</button>
          <button className="primary" onClick={() => navigate('battle')}>積み重ねた力で戦う →</button>
        </div>
        <p className="growth-footnote">{result.demoMode ? '※デモ用の数値です。実際の学習実績ではありません。' : '※学習時間・達成件数は記録された活動です。学力そのものを判定するものではありません。'}</p>
      </div>
    </section>
  )
}

export default function Result({ result, navigate }) {
  if (result.levelUp) {
    return <div className="page result-page fade-in growth-page"><LevelUpExperience result={result} navigate={navigate} /></div>
  }

  return <div className="page result-page fade-in">
    <span className="clear-badge">QUEST CLEAR!</span>
    <div className="trophy">✦</div>
    <h1>{result.quest.title}</h1>
    <p>{result.demoMode ? `${result.quest.minutes}分の模擬学習を記録しました（デモ）` : `${result.quest.minutes}分の学習を記録しました`}</p>
    <div className="focus-encouragement result-encouragement"><small>✦ QUEST COMPLETE</small><p>一つの目標を達成。次の一歩につなげよう。</p><span>{result.demoMode ? 'デモ累計' : '累計学習'} {result.totalMinutes}分 ・ 達成 {result.totalQuests}件</span></div>
    <div className="result-rewards">
      <div><small>経験値</small><strong>+{result.quest.exp}</strong></div>
      <div><small>バトル力</small><strong>+{result.power}</strong></div>
    </div>
    <div className="result-buttons">
      <button className="secondary" onClick={() => navigate('home')}>ホームへ</button>
      <button className="primary" onClick={() => navigate('battle')}>力を使って戦う →</button>
    </div>
  </div>
}
