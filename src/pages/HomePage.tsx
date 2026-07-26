import { Link } from 'react-router-dom'
import { games } from '../games/registry.ts'

export default function HomePage() {
  return (
    <main className="home">
      <h1 className="home__title">
        <span className="home__title-emoji">🎓</span>
        Math Games
      </h1>
      <p className="home__subtitle">Pick a game and start counting!</p>

      <ul className="game-list">
        {games.map((game) => (
          <li key={game.id}>
            <Link className="game-card" to={`/games/${game.id}`}>
              <span className="game-card__icon" aria-hidden="true">
                {game.icon}
              </span>
              <span className="game-card__text">
                <span className="game-card__title">{game.title}</span>
                <span className="game-card__description">
                  {game.description}
                </span>
              </span>
              <span className="game-card__arrow" aria-hidden="true">
                ▶
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  )
}
