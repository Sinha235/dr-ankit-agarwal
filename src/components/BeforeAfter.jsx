import { useState } from 'react'

export default function BeforeAfter({
  beforeImage,
  afterImage,
  before = beforeImage,
  after = afterImage,
  alt = '',
  aspect = '9 / 16',
}) {
  const [position, setPosition] = useState(50)

  const clip = `inset(0 ${100 - position}% 0 0)`

  return (
    <div className="ba-slider" style={{ aspectRatio: aspect }}>
      <img
        className="ba-img ba-after"
        src={after}
        alt={`${alt} — after`}
        draggable="false"
      />
      <div className="ba-before" style={{ clipPath: clip }}>
        <img className="ba-img" src={before} alt={`${alt} — before`} draggable="false" />
      </div>
      <div className="ba-divider" style={{ left: `${position}%` }}>
        <span className="ba-handle" />
      </div>
      <span className="ba-badge ba-badge-before">Before</span>
      <span className="ba-badge ba-badge-after">After</span>
      <input
        className="ba-range"
        type="range"
        min="0"
        max="100"
        step="1"
        value={position}
        onChange={(event) => setPosition(Number(event.target.value))}
        aria-label={`Before and after comparison for ${alt}`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
      />
    </div>
  )
}
