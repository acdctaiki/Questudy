// 軽量なSVG敵アート。外部画像なしで動作し、敵8種＋色調バリエーションに対応。
// イラスト用の共通グラデーションは、敵の個体IDに基づく一意の名前を使用。
export default function EnemyArt({ type = 'slime', accent = '#9f84ff', variant = 0 }) {
  const base = `questudy-${type}-${variant}`
  const fill = `url(#${base}-body)`
  const eye = '#fff1cf'
  const parts = {
    slime: <>
      <path d="M58 173 Q60 119 97 98 Q99 67 131 62 Q147 88 174 93 Q216 111 221 171 Q220 211 139 216 Q60 216 58 173Z" fill={fill} stroke="#d6c8ff" strokeWidth="4" />
      <ellipse cx="107" cy="157" rx="12" ry="18" fill="#17172c"/><ellipse cx="174" cy="157" rx="12" ry="18" fill="#17172c"/>
      <circle cx="109" cy="151" r="4" fill={eye}/><circle cx="176" cy="151" r="4" fill={eye}/>
      <path d="M126 185 Q141 195 157 183" fill="none" stroke="#282047" strokeWidth="5" strokeLinecap="round"/>
      <ellipse cx="102" cy="128" rx="14" ry="6" fill="#fff" opacity=".27" transform="rotate(-25 102 128)"/>
    </>,
    golem: <>
      <path d="M92 91 L118 72 L170 72 L198 95 L191 183 L167 211 L108 211 L84 182 Z" fill={fill} stroke="#bcd9ff" strokeWidth="5"/>
      <path d="M85 109 L47 123 L51 167 L83 179 M198 109 L234 120 L230 165 L199 181" fill="none" stroke="#82a2dd" strokeWidth="21" strokeLinejoin="round"/>
      <path d="M113 212 L104 239 M172 212 L178 239" stroke="#768db5" strokeWidth="19" strokeLinecap="round"/>
      <path d="M103 112 L136 118 L127 139 L104 135 Z M176 112 L145 118 L153 139 L178 135 Z" fill="#fff5d6"/>
      <path d="M115 166 L167 166 L157 179 L126 179 Z" fill="#202941"/>
      <path d="M143 87 L141 206" stroke="#b5d3fc" opacity=".36" strokeWidth="3"/>
    </>,
    dragon: <>
      <path d="M87 124 L32 57 L40 158 L88 170 M190 124 L247 58 L240 166 L197 169" fill="#684f79" stroke="#c78d96" strokeWidth="4"/>
      <path d="M111 98 L120 62 L143 85 L164 60 L172 95 Q206 106 202 166 Q202 215 147 220 Q93 217 79 174 Q81 126 111 98" fill={fill} stroke="#f4aea0" strokeWidth="5"/>
      <path d="M114 126 L134 138 L118 153 L95 139 Z M166 127 L147 138 L163 153 L187 139 Z" fill="#fff0cc"/>
      <path d="M116 175 Q145 198 177 172 L160 190 L148 181 L135 193 Z" fill="#34202b"/>
      <path d="M116 215 L98 233 M173 215 L193 232" stroke="#ae666b" strokeWidth="14" strokeLinecap="round"/>
    </>,
    demon: <>
      <path d="M78 133 L34 68 L83 93 L100 53 L124 93 M199 131 L241 68 L194 92 L179 52 L157 93" fill="#6b4978" stroke="#e2acdb" strokeWidth="4"/>
      <path d="M103 100 Q141 73 182 103 L214 213 Q143 258 66 213 Z" fill={fill} stroke="#e7c689" strokeWidth="5"/>
      <path d="M118 135 L139 144 L127 158 L108 148 Z M164 144 L185 135 L193 148 L174 158 Z" fill="#ffdf8a"/>
      <path d="M116 180 Q140 170 164 181" fill="none" stroke="#211225" strokeWidth="7" strokeLinecap="round"/>
      <path d="M142 81 L133 58 L147 41 L156 61 Z" fill="#f7d985"/>
    </>,
    mimic: <>
      <path d="M67 132 L79 95 L200 96 L213 133 L196 178 L83 178 Z" fill={fill} stroke="#a7fbec" strokeWidth="4"/>
      <rect x="63" y="140" width="155" height="71" rx="9" fill="#28647b" stroke="#9decdf" strokeWidth="4"/>
      <path d="M68 143 L96 174 L111 146 L126 176 L145 148 L164 176 L184 146 L204 174 L215 144" fill="#f3e9d7"/>
      <rect x="132" y="149" width="19" height="43" rx="5" fill="#ffc877"/>
      <ellipse cx="114" cy="121" rx="12" ry="8" fill="#fff5ce"/><ellipse cx="166" cy="121" rx="12" ry="8" fill="#fff5ce"/>
    </>,
    wraith: <>
      <path d="M141 57 Q204 62 199 135 Q197 166 226 187 Q191 181 184 203 Q170 224 137 214 Q114 230 90 201 Q72 186 53 199 Q85 169 82 129 Q79 61 141 57Z" fill={fill} stroke="#e5d4ff" strokeWidth="4"/>
      <path d="M103 132 Q117 110 132 132 Q124 153 109 157 Z M151 132 Q166 110 180 132 Q174 158 158 159Z" fill="#f9ecff"/>
      <path d="M121 179 Q140 196 161 177" fill="none" stroke="#473661" strokeWidth="5" strokeLinecap="round"/>
      <path d="M82 198 Q87 231 115 233 M197 193 Q207 224 182 231" fill="none" stroke="#c1a5fa" strokeWidth="8" opacity=".45"/>
    </>,
    beast: <>
      <path d="M76 112 L69 44 L114 88 L154 87 L210 42 L205 125 Q234 183 183 215 L100 216 Q50 178 76 112" fill={fill} stroke="#f1c19f" strokeWidth="5"/>
      <path d="M92 134 L125 145 L113 160 L88 150 M187 134 L151 145 L166 160 L193 150" fill="#fff5d8"/>
      <path d="M132 172 L148 172 L141 187 Z" fill="#2f1b21"/>
      <path d="M115 191 L128 205 L141 189 L153 206 L167 190" fill="none" stroke="#fee1c0" strokeWidth="5"/>
      <path d="M111 218 L106 239 M175 217 L180 239" stroke="#c97e65" strokeWidth="13" strokeLinecap="round"/>
    </>,
    guardian: <>
      <path d="M142 42 L193 73 L200 161 L175 218 L109 218 L83 161 L91 73 Z" fill={fill} stroke="#d2e5fc" strokeWidth="5"/>
      <path d="M142 50 L142 211 M93 113 L194 113" stroke="#9dbedc" strokeWidth="4" opacity=".6"/>
      <path d="M113 125 L132 134 L122 148 L107 138 M169 125 L150 134 L160 148 L176 138" fill="#ffe2a7"/>
      <path d="M128 174 L154 174 L142 190 Z" fill="#243c59"/>
      <path d="M86 169 L49 191 L74 212 L97 196 M198 169 L233 191 L209 212 L185 196" fill="#4b739d" stroke="#a9c5e6" strokeWidth="3"/>
      <path d="M142 20 L148 42 L164 51 L146 57 L139 73 L132 57 L114 51 L136 42 Z" fill="#ffdd91"/>
    </>,
  }

  return <svg className={`questudy-enemy-svg is-${type}`} viewBox="0 0 280 280" role="img" aria-label={`${type}の敵キャラクター`}>
    <defs>
      <radialGradient id={`${base}-body`} cx="33%" cy="25%" r="85%"><stop offset="0" stopColor="#f5efff"/><stop offset=".18" stopColor={accent}/><stop offset=".85" stopColor="#27314e"/><stop offset="1" stopColor="#151a2d"/></radialGradient>
      <radialGradient id={`${base}-aura`}><stop stopColor={accent} stopOpacity=".55"/><stop offset="1" stopColor={accent} stopOpacity="0"/></radialGradient>
    </defs>
    <ellipse cx="140" cy="142" rx="129" ry="112" fill={`url(#${base}-aura)`}/>
    <ellipse cx="140" cy="240" rx="95" ry="13" fill="#000" opacity=".26"/>
    <g className="questudy-enemy-body">{parts[type] || parts.slime}</g>
    <circle cx="55" cy="91" r="4" fill={eye} opacity=".65"/><circle cx="223" cy="103" r="3" fill={eye} opacity=".5"/>
  </svg>
}
