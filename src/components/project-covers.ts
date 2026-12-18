/** 项目卡片的抽象海报封面（内联 SVG，不依赖外部图片） */
export const projectCoverSvgs: string[] = [
  `
  <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <rect width="400" height="250" fill="#D7FF3C"/>
    <g fill="#111">
      <circle cx="300" cy="206" r="3"/><circle cx="314" cy="206" r="3"/><circle cx="328" cy="206" r="3"/><circle cx="342" cy="206" r="3"/><circle cx="356" cy="206" r="3"/>
      <circle cx="300" cy="220" r="3"/><circle cx="314" cy="220" r="3"/><circle cx="328" cy="220" r="3"/><circle cx="342" cy="220" r="3"/><circle cx="356" cy="220" r="3"/>
      <circle cx="300" cy="234" r="3"/><circle cx="314" cy="234" r="3"/><circle cx="328" cy="234" r="3"/><circle cx="342" cy="234" r="3"/><circle cx="356" cy="234" r="3"/>
    </g>
    <g stroke="#111" stroke-width="9" stroke-linecap="square">
      <path d="M328 -10 L412 74"/><path d="M360 -10 L432 62"/>
    </g>
    <circle cx="326" cy="86" r="52" fill="#FF8A5B" stroke="#111" stroke-width="4"/>
    <g transform="translate(32 38) rotate(-2 130 86)">
      <rect x="0" y="0" width="248" height="172" fill="#FFFDF6" stroke="#111" stroke-width="4"/>
      <rect x="0" y="0" width="248" height="28" fill="#111"/>
      <circle cx="15" cy="14" r="4" fill="#D7FF3C"/><circle cx="29" cy="14" r="4" fill="#FF9CC8"/><circle cx="43" cy="14" r="4" fill="#77C6FF"/>
      <rect x="16" y="44" width="84" height="8" fill="#111"/>
      <rect x="16" y="58" width="54" height="5" fill="#B9B2A2"/>
      <rect x="18" y="128" width="20" height="30" fill="#111"/>
      <rect x="48" y="112" width="20" height="46" fill="#FF8A5B" stroke="#111" stroke-width="3"/>
      <rect x="78" y="98" width="20" height="60" fill="#77C6FF" stroke="#111" stroke-width="3"/>
      <rect x="108" y="118" width="20" height="40" fill="#111"/>
      <rect x="138" y="84" width="20" height="74" fill="#D9B8FF" stroke="#111" stroke-width="3"/>
      <line x1="14" y1="158" x2="170" y2="158" stroke="#111" stroke-width="3"/>
      <circle cx="206" cy="102" r="26" fill="#D7FF3C" stroke="#111" stroke-width="4"/>
      <path d="M206 102 L206 76 A26 26 0 0 1 230 113 Z" fill="#111"/>
      <rect x="182" y="140" width="48" height="8" fill="#111"/>
      <rect x="182" y="154" width="30" height="5" fill="#B9B2A2"/>
    </g>
    <g transform="translate(40 212) rotate(-3)">
      <rect width="98" height="24" fill="#111"/>
      <text x="49" y="16" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="700" fill="#D7FF3C" letter-spacing="1">DATA / BI</text>
    </g>
  </svg>`,
  `
  <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <rect width="400" height="250" fill="#D9B8FF"/>
    <g fill="#111" opacity=".85">
      <circle cx="28" cy="26" r="3"/><circle cx="42" cy="26" r="3"/><circle cx="56" cy="26" r="3"/>
      <circle cx="28" cy="40" r="3"/><circle cx="42" cy="40" r="3"/><circle cx="56" cy="40" r="3"/>
    </g>
    <g stroke="#111" stroke-width="3" opacity=".32">
      <path d="M0 70 H400"/><path d="M0 180 H400"/>
    </g>
    <g transform="translate(48 42) rotate(-3 140 86)">
      <rect x="0" y="0" width="236" height="170" fill="#FFFDF6" stroke="#111" stroke-width="4"/>
      <rect x="0" y="0" width="236" height="28" fill="#111"/>
      <text x="14" y="19" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="#D9B8FF" letter-spacing="1">AURORA / UI KIT</text>
      <rect x="16" y="44" width="90" height="28" fill="#D7FF3C" stroke="#111" stroke-width="3"/>
      <text x="61" y="62" text-anchor="middle" font-family="Archivo Black, sans-serif" font-size="10" fill="#111">BUTTON</text>
      <rect x="118" y="44" width="44" height="28" rx="14" fill="#111"/>
      <circle cx="148" cy="58" r="9" fill="#D7FF3C"/>
      <rect x="174" y="50" width="44" height="16" fill="#77C6FF" stroke="#111" stroke-width="3"/>
      <rect x="16" y="86" width="122" height="22" fill="#F4EFE3" stroke="#111" stroke-width="3"/>
      <rect x="24" y="94" width="64" height="5" fill="#111"/>
      <rect x="148" y="86" width="70" height="22" fill="#FF9CC8" stroke="#111" stroke-width="3"/>
      <text x="183" y="101" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700" fill="#111">TAG</text>
      <circle cx="32" cy="136" r="12" fill="#FF8A5B" stroke="#111" stroke-width="3"/>
      <circle cx="50" cy="136" r="12" fill="#D7FF3C" stroke="#111" stroke-width="3"/>
      <circle cx="68" cy="136" r="12" fill="#FF9CC8" stroke="#111" stroke-width="3"/>
      <rect x="96" y="128" width="84" height="16" fill="#111"/>
      <rect x="190" y="130" width="30" height="10" fill="#D9B8FF" stroke="#111" stroke-width="2.5"/>
    </g>
    <g transform="translate(296 34) rotate(6)">
      <rect width="76" height="58" fill="#D7FF3C" stroke="#111" stroke-width="4"/>
      <circle cx="19" cy="19" r="8" fill="#111"/>
      <rect x="32" y="13" width="30" height="6" fill="#111"/>
      <rect x="32" y="24" width="20" height="5" fill="#111"/>
      <rect x="11" y="38" width="54" height="10" fill="#FFFDF6" stroke="#111" stroke-width="2.5"/>
    </g>
    <g transform="translate(312 178) rotate(-6)">
      <rect width="52" height="38" fill="#111"/>
      <path d="M13 19 l8 8 l15 -16" stroke="#D7FF3C" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g transform="translate(38 204) rotate(3)">
      <rect width="118" height="25" fill="#111"/>
      <text x="59" y="17" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="700" fill="#D9B8FF" letter-spacing=".6">DESIGN SYSTEM</text>
    </g>
  </svg>`,
  `
  <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <rect width="400" height="250" fill="#77C6FF"/>
    <g stroke="#111" stroke-width="6" opacity=".9">
      <path d="M-20 250 L80 50"/><path d="M20 250 L120 50"/><path d="M-60 250 L40 50"/>
    </g>
    <g fill="#111">
      <circle cx="332" cy="222" r="3"/><circle cx="346" cy="222" r="3"/><circle cx="360" cy="222" r="3"/><circle cx="374" cy="222" r="3"/>
      <circle cx="332" cy="236" r="3"/><circle cx="346" cy="236" r="3"/><circle cx="360" cy="236" r="3"/><circle cx="374" cy="236" r="3"/>
    </g>
    <g transform="translate(42 32) rotate(-2 110 92)">
      <rect width="222" height="186" fill="#FFFDF6" stroke="#111" stroke-width="4"/>
      <rect width="222" height="34" fill="#111"/>
      <text x="14" y="22" font-family="Archivo Black, sans-serif" font-size="12" fill="#D7FF3C" letter-spacing=".4">DAILY FLOW</text>
      <rect x="16" y="52" width="20" height="20" fill="#D7FF3C" stroke="#111" stroke-width="3"/>
      <path d="M20 62 l4 4 l8 -9" stroke="#111" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="48" y="56" width="124" height="7" fill="#111"/>
      <rect x="48" y="68" width="74" height="5" fill="#B9B2A2"/>
      <line x1="16" y1="86" x2="206" y2="86" stroke="#111" stroke-width="2" stroke-dasharray="4 4"/>
      <rect x="16" y="98" width="20" height="20" fill="#FFFDF6" stroke="#111" stroke-width="3"/>
      <rect x="48" y="102" width="96" height="7" fill="#111"/>
      <rect x="48" y="114" width="114" height="5" fill="#B9B2A2"/>
      <line x1="16" y1="132" x2="206" y2="132" stroke="#111" stroke-width="2" stroke-dasharray="4 4"/>
      <rect x="16" y="144" width="20" height="20" fill="#FF8A5B" stroke="#111" stroke-width="3"/>
      <rect x="48" y="148" width="106" height="7" fill="#111"/>
      <rect x="48" y="160" width="58" height="5" fill="#B9B2A2"/>
    </g>
    <g transform="translate(268 52) rotate(5)">
      <rect x="36" y="-4" width="28" height="10" fill="#111"/>
      <circle cx="50" cy="52" r="48" fill="#FFD447" stroke="#111" stroke-width="4"/>
      <circle cx="50" cy="52" r="33" fill="#FFFDF6" stroke="#111" stroke-width="3"/>
      <path d="M50 35 V52 L62 60" stroke="#111" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g transform="translate(286 184) rotate(-4)">
      <rect width="86" height="25" fill="#111"/>
      <text x="43" y="17" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="700" fill="#77C6FF" letter-spacing=".7">FOCUS / PWA</text>
    </g>
  </svg>`,
]
