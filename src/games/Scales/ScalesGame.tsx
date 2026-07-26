import { useState } from 'react'
import { Link } from 'react-router-dom'
import NumberCounter from './NumberCounter.tsx'
import './ScalesGame.css'

const MIN = 0
const MAX = 1000
const MAX_ANGLE = 15 // degrees the beam tilts at the largest difference

// SVG geometry (viewBox is "0 0 440 380").
const CX = 220 // pivot x
const CY = 100 // pivot y (beam height)
const HALF = 150 // half the beam length
const PAN_DY = 62 // how far the pans hang below the beam ends
const LEFT_X = CX - HALF
const RIGHT_X = CX + HALF

const LEFT_COLOR = '#3b82f6'
const RIGHT_COLOR = '#ec4899'

/** One hanging pan with its chains and a weight sized to the number. */
function Pan({
  endX,
  angle,
  value,
  accent,
}: {
  endX: number
  angle: number
  value: number
  accent: string
}) {
  const panCy = CY + PAN_DY
  // The weight grows with the number (as a fraction of MAX) so a bigger
  // number looks heavier, regardless of the range.
  const fraction = value / MAX
  const w = value > 0 ? 26 + fraction * 50 : 0
  const h = value > 0 ? 12 + fraction * 62 : 0

  return (
    // Counter-rotate so the pan and weight stay upright while the beam tilts.
    <g
      className="scale-pan-group"
      transform={`rotate(${-angle} ${endX} ${CY})`}
    >
      <line className="scale-chain" x1={endX} y1={CY} x2={endX - 34} y2={panCy} />
      <line className="scale-chain" x1={endX} y1={CY} x2={endX + 34} y2={panCy} />
      <ellipse className="scale-pan" cx={endX} cy={panCy} rx={44} ry={9} />
      {value > 0 && (
        <>
          <rect
            className="scale-weight"
            x={endX - w / 2}
            y={panCy - 7 - h}
            width={w}
            height={h}
            rx={7}
            fill={accent}
          />
          {h > 22 && (
            <text
              className="scale-weight-label"
              x={endX}
              y={panCy - 7 - h / 2}
              textAnchor="middle"
              dominantBaseline="central"
            >
              {value}
            </text>
          )}
        </>
      )}
    </g>
  )
}

export default function ScalesGame() {
  const [left, setLeft] = useState(300)
  const [right, setRight] = useState(300)

  // Positive angle tilts the beam clockwise, lowering the right (heavier) side.
  const angle = ((right - left) / MAX) * MAX_ANGLE

  const status =
    left === right
      ? 'Perfectly balanced! ⚖️'
      : left > right
        ? 'The left side is heavier ⬅️'
        : 'The right side is heavier ➡️'

  return (
    <main className="scales">
      <header className="scales__header">
        <Link className="scales__back" to="/">
          ← Games
        </Link>
        <h1 className="scales__title">Scales</h1>
      </header>

      <div className="scales__stage">
        {/* Section 1: left number */}
        <section className="scales__side" aria-label="Left number">
          <h2 className="scales__side-label">Left</h2>
          <NumberCounter
            value={left}
            onChange={setLeft}
            min={MIN}
            max={MAX}
            color={LEFT_COLOR}
            ariaLabel="Left number"
          />
        </section>

        {/* Section 2: the interactive scale */}
        <div className="scales__scale">
          <svg
            className="scale-svg"
            viewBox="0 0 440 380"
            role="img"
            aria-label={`Balance scale. ${status}`}
          >
            {/* Base and central stand */}
            <ellipse className="scale-base" cx={CX} cy={344} rx={82} ry={14} />
            <polygon
              className="scale-stand"
              points={`${CX - 7},${CY} ${CX + 7},${CY} ${CX + 18},344 ${CX - 18},344`}
            />

            {/* Tilting beam with both pans */}
            <g
              className="scale-beam-group"
              transform={`rotate(${angle} ${CX} ${CY})`}
            >
              <line
                className="scale-beam"
                x1={LEFT_X}
                y1={CY}
                x2={RIGHT_X}
                y2={CY}
              />
              <circle className="scale-cap" cx={LEFT_X} cy={CY} r={7} />
              <circle className="scale-cap" cx={RIGHT_X} cy={CY} r={7} />
              <Pan endX={LEFT_X} angle={angle} value={left} accent={LEFT_COLOR} />
              <Pan
                endX={RIGHT_X}
                angle={angle}
                value={right}
                accent={RIGHT_COLOR}
              />
            </g>

            {/* Pivot on top of the stand */}
            <circle className="scale-pivot" cx={CX} cy={CY} r={9} />
          </svg>

          <p className="scales__status" aria-live="polite">
            {status}
          </p>
        </div>

        {/* Section 3: right number */}
        <section className="scales__side" aria-label="Right number">
          <h2 className="scales__side-label">Right</h2>
          <NumberCounter
            value={right}
            onChange={setRight}
            min={MIN}
            max={MAX}
            color={RIGHT_COLOR}
            ariaLabel="Right number"
          />
        </section>
      </div>
    </main>
  )
}
