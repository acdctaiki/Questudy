/**
 * Questudy / チーム20
 * 企画書 5.1 に基づく主担当: C 吉永 慎太郎
 * 担当領域: 成長・バトル
 * このファイルの役割: 敵の表示、攻撃操作、戦闘演出
 * 担当区分を示すコメントであり、個々の変更の執筆者を示すものではありません。
 */

import { useEffect, useState } from 'react'
import { PageHead } from './Common.jsx'
import { enemyPresentation } from '../utils/game.js'
import EnemyArt from './EnemyArt.jsx'
import './battle-upgrade.css'

export default function Battle({ data, onAttack }) {
  const [event, setEvent] = useState(null)
  const [hitting, setHitting] = useState(false)
  const enemy = data.enemy
  const meta = enemyPresentation(enemy.id)
  const hp = Math.max(0, Math.min(100, enemy.hp / Math.max(1, enemy.maxHp) * 100))
  const progress = meta.chapter.progress
  const canAttack = data.player.power > 0

  function attack(hits = 1) {
    if (!canAttack) return
    setHitting(false)
    // 再トリガーできるよう、一度アニメーション用クラスを外します。
    requestAnimationFrame(() => setHitting(true))
    setEvent(onAttack(hits))
  }

  useEffect(() => {
    if (!event) return
    const end = setTimeout(() => { setEvent(null); setHitting(false) }, 1900)
    return () => clearTimeout(end)
  }, [event])

  return <div className="page battle-page fade-in">
    <PageHead eyebrow={`CHAPTER ${String(meta.chapter.number).padStart(2, '0')}`} title="集中を阻む敵" copy="学習で蓄えた力を使い、先延ばしを打ち破れ。"/>
    <section className="questudy-chapter" style={{'--enemy-accent':meta.chapter.accent}}>
      <div><small>現在の冒険</small><strong>{meta.chapter.label}</strong><span>{meta.chapter.lap > 1 ? `${meta.chapter.lap}周目の冒険` : '冒険を続けよう'}</span></div>
      <div className="chapter-progress" aria-label={`この章の${progress}体目`}>
        {[1, 2, 3, 4].map(index => <i key={index} className={index <= progress ? 'done' : ''}/>)}
      </div>
    </section>
    <div className={`battle-arena upgraded-battle ${hitting ? 'is-hitting' : ''}`} style={{'--enemy-accent':meta.accent}}>
      <div className="enemy-name">
        <span>{meta.isBoss ? 'BOSS ENCOUNTER' : 'ENEMY ENCOUNTER'}</span>
        <h2>{meta.name}</h2>
        <div className="enemy-hp"><i style={{width:`${hp}%`}}/></div>
        <small>HP {enemy.hp} / {enemy.maxHp}</small>
      </div>
      <div className="questudy-enemy-stage">
        <div className="questudy-runes" aria-hidden="true">✧　◇　✦　◇　✧</div>
        <EnemyArt type={meta.type} accent={meta.accent} variant={meta.variant}/>
        {hitting && <div className="questudy-attack-flash" aria-hidden="true"/>}
        {event && <div role="status" className={`questudy-battle-event ${event.defeated ? 'defeat' : ''}`}>
          {event.defeated ? `撃破！ ${event.name}` : `−${event.damage} ダメージ`}
          {event.hits > 1 && <small>{event.hits}連撃！</small>}
        </div>}
      </div>
      <p className="questudy-enemy-advice">「{meta.advice}」</p>
      <div className="battle-power"><span>学習で手に入れたバトル力</span><strong>⚡ {data.player.power}</strong></div>
      <div className="questudy-battle-actions">
        <button className="primary attack-button" disabled={!canAttack} onClick={() => attack(1)}>
          {canAttack ? '集中斬り（力を1消費）' : 'クエストを達成して力をためよう'}
        </button>
        <button className="secondary questudy-combo" disabled={data.player.power < 2} onClick={() => attack(3)}>
          連続攻撃（最大3回）
        </button>
      </div>
      <p className="questudy-battle-hint">連続攻撃は敵を倒した時点で止まり、残りのバトル力は消費しません。</p>
    </div>
    <p className="battle-note">撃破数：{enemy.defeated}体　｜　攻撃1回のダメージ：{10 + data.player.level * 2}</p>
  </div>
}
