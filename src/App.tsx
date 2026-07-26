import { Routes, Route, Navigate } from 'react-router-dom'
import HomePage from './pages/HomePage.tsx'
import { games } from './games/registry.ts'
import './App.css'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      {games.map((game) => {
        const GameComponent = game.component
        return (
          <Route
            key={game.id}
            path={`/games/${game.id}`}
            element={<GameComponent />}
          />
        )
      })}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
