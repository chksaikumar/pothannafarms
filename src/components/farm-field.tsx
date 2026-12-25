// Drawn wheat along the bottom of the hero, with the delivery van driving past behind it.
const STALKS = Array.from({ length: 46 }, (_, i) => ({
  x: 12 + i * 26 + ((i * 37) % 13),
  h: 62 + ((i * 53) % 44),
  delay: -((i * 29) % 40) / 10,
}))

export function FarmField() {
  return (
    <svg className="farm-field" viewBox="0 0 1200 150" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <g className="van">
        <path d="M0 74h72v42H0z" fill="#f5e6d3" />
        <path d="M72 86h24l16 16v14H72z" fill="#e2b04a" />
        <path d="M79 91h15l9 11H79z" fill="#1b4332" />
        <path d="M22 104c0-16 14-20 28-19-1 13-9 21-28 19zM22 104l16-11" fill="#2d6a4f" stroke="#1b4332" strokeWidth="2" />
        <circle cx="20" cy="117" r="10" fill="#14201a" /><circle cx="90" cy="117" r="10" fill="#14201a" />
      </g>
      <path d="M0 128c200-14 400 8 620-2s400-10 580 2v24H0z" fill="#8a6a24" />
      {STALKS.map(({ x, h, delay }) => (
        <g key={x} className="stalk" style={{ animationDelay: `${delay}s`, transformOrigin: `${x}px 150px` }}>
          <path d={`M${x} 150V${150 - h}`} stroke="#d9a93f" strokeWidth="2.5" />
          {[0, 1, 2, 3, 4].map((g) => (
            <path key={g} d={`M${x} ${150 - h + g * 7}q-7-3-6-10 7 2 6 10q7-3 6-10-7 2-6 10`} fill="#f0c75e" />
          ))}
        </g>
      ))}
    </svg>
  )
}
