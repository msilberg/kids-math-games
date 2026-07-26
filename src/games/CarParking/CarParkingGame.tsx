import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  randomLot,
  GRID_SIZE,
  TOTAL_SLOTS,
  MIN_COUNT,
  MAX_COUNT,
  type Car,
} from './cars.ts'
import './CarParkingGame.css'

export default function CarParkingGame() {
  // How many cars are currently parked. This is the number the child counts.
  const [count, setCount] = useState(0)
  // A fixed random car type for each of the 100 slots. Slots fill up in order,
  // so slot i shows its car when i < count.
  const [lot, setLot] = useState(randomLot)
  // The car currently being hovered, shown 5x larger in the magnifier modal.
  const [magnified, setMagnified] = useState<Car | null>(null)

  const decrease = () => setCount((c) => Math.max(MIN_COUNT, c - 1))
  const increase = () => setCount((c) => Math.min(MAX_COUNT, c + 1))
  const shuffle = () => setLot(randomLot())

  const atMin = count <= MIN_COUNT
  const atMax = count >= MAX_COUNT

  return (
    <main className="parking">
      <header className="parking__header">
        <Link className="parking__back" to="/">
          ← Games
        </Link>
        <h1 className="parking__title">Car Parking Counter</h1>
      </header>

      {/* Level 1 + 2: the big counter and its +/- buttons */}
      <section className="counter" aria-label="Counter">
        <div className="counter__number" aria-live="polite">
          {count}
        </div>
        <div className="counter__buttons">
          <button
            type="button"
            className="counter__btn counter__btn--minus"
            onClick={decrease}
            disabled={atMin}
            aria-label="Remove one car"
          >
            −
          </button>
          <button
            type="button"
            className="counter__btn counter__btn--plus"
            onClick={increase}
            disabled={atMax}
            aria-label="Add one car"
          >
            +
          </button>
        </div>
        <p className="counter__hint">
          {count === 0
            ? 'The parking lot is empty. Press + to park a car!'
            : count === MAX_COUNT
              ? 'The parking lot is full! 🎉'
              : `${count} car${count === 1 ? '' : 's'} parked`}
        </p>
      </section>

      {/* Level 3: the 10x10 parking lot */}
      <section className="lot" aria-label="Parking lot">
        <div
          className="lot__grid"
          style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)` }}
        >
          {Array.from({ length: TOTAL_SLOTS }, (_, i) => {
            const parked = i < count
            const car = lot[i]
            return (
              <div
                key={i}
                className={`slot${parked ? ' slot--filled' : ''}`}
                title={parked ? car.name : 'Empty space'}
                onMouseEnter={parked ? () => setMagnified(car) : undefined}
                onMouseLeave={parked ? () => setMagnified(null) : undefined}
              >
                {parked ? (
                  <span className="slot__car" role="img" aria-label={car.name}>
                    {car.emoji}
                  </span>
                ) : null}
              </div>
            )
          })}
        </div>

        {/* Magnifier modal: appears over the matrix while a car is hovered. */}
        {magnified ? (
          <div className="magnifier" role="dialog" aria-label={magnified.name}>
            <span className="magnifier__car" role="img" aria-label={magnified.name}>
              {magnified.emoji}
            </span>
            <span className="magnifier__name">{magnified.name}</span>
          </div>
        ) : null}
      </section>

      <button type="button" className="parking__shuffle" onClick={shuffle}>
        🔀 New cars
      </button>
    </main>
  )
}
