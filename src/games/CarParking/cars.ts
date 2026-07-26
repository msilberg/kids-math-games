/** The kinds of vehicles that can appear in the parking lot. */
export interface Car {
  id: string
  name: string
  emoji: string
}

export const CARS: Car[] = [
  { id: 'passenger', name: 'Passenger car', emoji: '🚗' },
  { id: 'sport', name: 'Sport car', emoji: '🏎️' },
  { id: 'lorry', name: 'Lorry truck', emoji: '🚚' },
  { id: 'fire', name: 'Fire truck', emoji: '🚒' },
  { id: 'police', name: 'Police car', emoji: '🚓' },
  { id: 'ambulance', name: 'Ambulance', emoji: '🚑' },
]

export const GRID_SIZE = 10
export const TOTAL_SLOTS = GRID_SIZE * GRID_SIZE // 100
export const MIN_COUNT = 0
export const MAX_COUNT = TOTAL_SLOTS

/** Build an array of `TOTAL_SLOTS` randomly chosen cars, one per parking slot. */
export function randomLot(): Car[] {
  return Array.from(
    { length: TOTAL_SLOTS },
    () => CARS[Math.floor(Math.random() * CARS.length)],
  )
}
