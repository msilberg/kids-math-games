import type { ComponentType } from 'react'
import CarParkingGame from './CarParking/CarParkingGame.tsx'
import ScalesGame from './Scales/ScalesGame.tsx'

/** A single math game entry shown on the home page and mounted at its route. */
export interface Game {
  /** URL slug, e.g. "car-parking" -> /games/car-parking */
  id: string
  /** Kid-friendly title shown on the game card. */
  title: string
  /** Short one-line description of what the game teaches. */
  description: string
  /** Big emoji used as the game's icon on the home page. */
  icon: string
  /** The React component that renders the game. */
  component: ComponentType
}

/**
 * The list of available games. To add a new game, create its component and
 * append an entry here — the home page and routing pick it up automatically.
 */
export const games: Game[] = [
  {
    id: 'car-parking',
    title: 'Car Parking Counter',
    description: 'Count cars from 0 to 100 by parking and un-parking them!',
    icon: '🚗',
    component: CarParkingGame,
  },
  {
    id: 'scales',
    title: 'Scales',
    description: 'Balance two numbers and see which side weighs more!',
    icon: '⚖️',
    component: ScalesGame,
  },
]
