import { useEffect, useState, type CSSProperties } from 'react'

interface NumberCounterProps {
  value: number
  onChange: (n: number) => void
  min: number
  max: number
  /** Accent color used for the input border/number and buttons. */
  color: string
  /** Accessible label, e.g. "Left number". */
  ariaLabel: string
}

/**
 * A big number the child can change with + / − buttons OR by typing directly.
 * The value is always clamped to [min, max].
 */
export default function NumberCounter({
  value,
  onChange,
  min,
  max,
  color,
  ariaLabel,
}: NumberCounterProps) {
  // Local text mirrors the value but stays editable (e.g. empty while typing).
  const [text, setText] = useState(String(value))
  useEffect(() => {
    setText(String(value))
  }, [value])

  const clamp = (n: number) => Math.max(min, Math.min(max, n))

  const handleInput = (raw: string) => {
    const cleaned = raw.replace(/[^0-9]/g, '')
    setText(cleaned)
    if (cleaned === '') return
    onChange(clamp(parseInt(cleaned, 10)))
  }

  return (
    <div className="ncounter" style={{ '--accent': color } as CSSProperties}>
      <input
        className="ncounter__input"
        type="text"
        inputMode="numeric"
        value={text}
        aria-label={ariaLabel}
        onChange={(e) => handleInput(e.target.value)}
        onBlur={() => setText(String(value))}
        onFocus={(e) => e.target.select()}
      />
      <div className="ncounter__buttons">
        <button
          type="button"
          className="ncounter__btn ncounter__btn--minus"
          onClick={() => onChange(clamp(value - 1))}
          disabled={value <= min}
          aria-label={`Decrease ${ariaLabel}`}
        >
          −
        </button>
        <button
          type="button"
          className="ncounter__btn ncounter__btn--plus"
          onClick={() => onChange(clamp(value + 1))}
          disabled={value >= max}
          aria-label={`Increase ${ariaLabel}`}
        >
          +
        </button>
      </div>
    </div>
  )
}
