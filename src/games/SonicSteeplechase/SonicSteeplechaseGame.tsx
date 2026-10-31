import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import './SonicSteeplechaseGame.css'

type Motion = { kind: 'jump' | 'fall'; start: number }
const LIMIT = 1000
const STEP = 205
const RISE = 48

function sonic(c: CanvasRenderingContext2D, x: number, y: number, airborne: boolean, time: number) {
  c.save()
  c.translate(x, y + (airborne ? 0 : Math.sin(time / 180) * 2))
  c.lineJoin = 'round'
  c.strokeStyle = '#102f86'
  c.lineWidth = 3
  // Swept-back quills, blue body, peach muzzle, gloves, and red shoes.
  c.fillStyle = '#1369e8'
  c.beginPath()
  c.moveTo(7, -77); c.lineTo(-34, -83); c.lineTo(-23, -65)
  c.lineTo(-43, -61); c.lineTo(-25, -48); c.lineTo(-36, -38)
  c.lineTo(-10, -36); c.quadraticCurveTo(22, -29, 25, -59)
  c.quadraticCurveTo(27, -80, 7, -77); c.fill(); c.stroke()
  c.beginPath(); c.ellipse(-3, -30, 15, 21, 0, 0, Math.PI * 2); c.fill(); c.stroke()
  c.fillStyle = '#f8c694'
  c.beginPath(); c.ellipse(0, -28, 8, 13, 0, 0, Math.PI * 2); c.fill()
  c.beginPath(); c.ellipse(15, -51, 17, 10, 0, 0, Math.PI * 2); c.fill()
  c.fillStyle = 'white'
  c.beginPath(); c.ellipse(14, -65, 9, 13, .15, 0, Math.PI * 2); c.fill()
  c.fillStyle = '#173c40'; c.beginPath(); c.ellipse(19, -64, 3, 7, 0, 0, Math.PI * 2); c.fill()
  c.fillStyle = '#142336'; c.beginPath(); c.ellipse(31, -54, 5, 4, 0, 0, Math.PI * 2); c.fill()
  c.fillStyle = '#1369e8'; c.beginPath(); c.moveTo(-9, -77); c.lineTo(-8, -94); c.lineTo(4, -79); c.fill(); c.stroke()
  c.fillStyle = '#f8c694'; c.beginPath(); c.moveTo(-6, -80); c.lineTo(-6, -88); c.lineTo(0, -80); c.fill()
  c.strokeStyle = '#1265d5'; c.lineWidth = 7
  for (const side of [-1, 1]) {
    c.beginPath(); c.moveTo(side * 10, -34); c.lineTo(side * 23, airborne ? -43 : -22); c.stroke()
    c.fillStyle = '#fff'; c.beginPath(); c.ellipse(side * 24, airborne ? -43 : -21, 8, 7, 0, 0, Math.PI * 2); c.fill()
    c.beginPath(); c.moveTo(side * 6, -12); c.lineTo(side * 12, -3); c.stroke()
    c.fillStyle = '#e83242'; c.beginPath(); c.ellipse(side * 12 + 5, -3, 15, 7, -.1, 0, Math.PI * 2); c.fill()
    c.fillStyle = '#fff'; c.fillRect(side * 12 - 1, -9, 5, 10)
  }
  c.restore()
}

function draw(c: CanvasRenderingContext2D, w: number, h: number, n: number, motion: Motion | null, now: number) {
  c.clearRect(0, 0, w, h)
  const sky = c.createLinearGradient(0, 0, 0, h)
  sky.addColorStop(0, '#86d5e7'); sky.addColorStop(.65, '#e3efe3'); sky.addColorStop(1, '#f4dfb0')
  c.fillStyle = sky; c.fillRect(0, 0, w, h)
  const scale = Math.min(w / 1000, h / 550)
  c.save(); c.scale(scale, scale)
  const width = w / scale, height = h / scale
  c.fillStyle = '#fff4c5'; c.beginPath(); c.arc(width - 115, 85, 43, 0, Math.PI * 2); c.fill()
  const elapsed = motion ? now - motion.start : 0
  const progress = motion?.kind === 'jump' ? Math.min(elapsed / 720, 1) : 0
  const ease = progress * progress * (3 - 2 * progress)
  const camera = n - 1 + ease
  // Distant hills and temple silhouettes scroll more slowly than the foreground.
  for (let layer = 0; layer < 2; layer++) {
    c.fillStyle = layer === 0 ? '#a8c7bc' : '#7fa99b'
    c.beginPath(); c.moveTo(0, height)
    for (let x = 0; x <= width + 40; x += 40) c.lineTo(x, height * .57 + layer * 60 + Math.sin((x + camera * (10 + layer * 8)) / 140) * 37)
    c.lineTo(width + 40, height); c.fill()
  }
  c.fillStyle = '#d1c9a7'
  for (let i = -1; i < width / 440 + 2; i++) {
    const x = i * 440 - (camera * 18 % 440), y = height * .55
    for (let k = 0; k < 5; k++) c.fillRect(x + k * 30, y - 65, 12, 85)
    c.fillRect(x - 8, y - 72, 150, 12)
    c.beginPath(); c.moveTo(x - 14, y - 74); c.lineTo(x + 65, y - 110); c.lineTo(x + 148, y - 74); c.fill()
  }
  const baseY = height * .67
  for (let i = Math.max(1, n - 3); i <= Math.min(LIMIT, n + Math.ceil(width / STEP) + 2); i++) {
    const x = width * .3 + (i - 1 - camera) * STEP
    const y = baseY - (i - 1 - camera) * RISE
    const stone = c.createLinearGradient(x - 48, 0, x + 48, 0)
    stone.addColorStop(0, '#c3ac7b'); stone.addColorStop(.35, '#f6e8bb'); stone.addColorStop(1, '#c9b184')
    c.fillStyle = stone; c.fillRect(x - 43, y + 20, 86, height + 80)
    c.strokeStyle = '#baa273'; c.lineWidth = 2
    for (let flute = -30; flute <= 30; flute += 15) {
      c.beginPath(); c.moveTo(x + flute, y + 32); c.lineTo(x + flute, height); c.stroke()
    }
    c.fillStyle = '#b49a6b'; c.fillRect(x - 54, y + 10, 108, 13)
    c.fillStyle = '#f6e7bc'; c.fillRect(x - 61, y, 122, 12)
    c.fillStyle = '#e0cc9b'; c.fillRect(x - 50, y + 23, 100, 9)
    if (i === n || (i === n + 1 && n < LIMIT)) {
      c.fillStyle = i === n ? '#173e58' : '#795b31'
      c.font = 'bold 36px system-ui'; c.textAlign = 'center'; c.fillText(i === n ? String(n) : '?', x, y + 83)
    }
    // Ivy growing along the temple stones.
    c.strokeStyle = '#648352'; c.lineWidth = 3
    c.beginPath(); c.moveTo(x + 43, y + 35); c.quadraticCurveTo(x + 25, y + 96, x + 47, y + 155); c.stroke()
    c.fillStyle = '#648352'
    for (let leaf = 0; leaf < 5; leaf++) { c.beginPath(); c.ellipse(x + 40 + (leaf % 2 ? 6 : -6), y + 43 + leaf * 21, 9, 4, leaf % 2 ? -.6 : .6, 0, Math.PI * 2); c.fill() }
  }
  let sx = width * .3, sy = baseY
  if (motion?.kind === 'jump') {
    sx += (progress - ease) * STEP
    sy -= (progress - ease) * RISE + Math.sin(progress * Math.PI) * 135
  } else if (motion?.kind === 'fall') {
    const t = Math.min(elapsed / 650, 1)
    sx += t * STEP * .52
    sy += -Math.sin(t * Math.PI) * 100 + t * t * (height + 110)
  }
  sonic(c, sx, sy, !!motion, now)
  if (n === LIMIT) {
    c.fillStyle = '#173e58'; c.font = 'bold 30px system-ui'; c.textAlign = 'center'; c.fillText('🏆 1,000 columns conquered!', width / 2, 65)
  }
  c.restore()
}

export default function SonicSteeplechaseGame() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const state = useRef<{ number: number; motion: Motion | null }>({ number: 1, motion: null })
  const [number, setNumber] = useState(1)
  const [answer, setAnswer] = useState('')
  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState('What number comes next?')

  useEffect(() => {
    const element = canvas.current!
    const c = element.getContext('2d')!
    let frame = 0
    const render = (now: number) => {
      const { number: current, motion } = state.current
      if (motion && now - motion.start >= (motion.kind === 'jump' ? 720 : 1650)) {
        const next = current + (motion.kind === 'jump' ? 1 : 0)
        state.current = { number: next, motion: null }
        setNumber(next); setBusy(false)
        setStatus(next === LIMIT ? 'Amazing! You reached 1,000!' : motion.kind === 'jump' ? 'Great jump! What comes next?' : 'Back on your column. Try the next number again!')
        input.current?.focus()
      }
      const rect = element.getBoundingClientRect()
      const dpr = window.devicePixelRatio || 1
      const pw = Math.round(rect.width * dpr), ph = Math.round(rect.height * dpr)
      if (element.width !== pw || element.height !== ph) { element.width = pw; element.height = ph }
      c.setTransform(dpr, 0, 0, dpr, 0, 0)
      draw(c, rect.width, rect.height, state.current.number, state.current.motion, now)
      frame = requestAnimationFrame(render)
    }
    frame = requestAnimationFrame(render)
    return () => cancelAnimationFrame(frame)
  }, [])

  function submit(event: FormEvent) {
    event.preventDefault()
    if (state.current.motion || state.current.number === LIMIT || !answer.trim()) return
    const correct = /^\d+$/.test(answer) && Number(answer) === state.current.number + 1
    state.current.motion = { kind: correct ? 'jump' : 'fall', start: performance.now() }
    setBusy(true); setAnswer('')
    setStatus(correct ? 'Here we go!' : 'Oops! Let’s try that again…')
  }

  function restart() {
    state.current = { number: 1, motion: null }
    setNumber(1); setAnswer(''); setBusy(false); setStatus('What number comes next?')
    input.current?.focus()
  }

  return (
    <main className="steeple">
      <header className="steeple__header">
        <Link to="/">← All games</Link>
        <span className="steeple__tag">COUNTING ADVENTURE · 1–1,000</span>
        <button onClick={restart} className="steeple__restart">↻ Start over</button>
      </header>
      <div className="steeple__intro"><h1>Sonic’s steeplechase</h1><p>Ancient ruins. One mighty climb. What number comes next?</p></div>
      <section className="steeple__scene" aria-label="Steeplechase game">
        <div className="steeple__badge">🏛️ COLUMN <strong>{number.toLocaleString()} <span>/ 1,000</span></strong></div>
        <canvas ref={canvas} role="img" aria-label={`Sonic stands on column ${number}.${number < LIMIT ? ' The next, higher column has a question mark.' : ' You have reached the final column!'}`} />
        <div className="steeple__scene-caption">THE ENDLESS TEMPLE</div>
      </section>
      <section className="steeple__controls">
        <p className="steeple__status" role="status" aria-live="polite">{status}</p>
        {number < LIMIT ? <form onSubmit={submit}>
          <label htmlFor="next-column">Type the next number</label>
          <div className="steeple__answer"><input ref={input} id="next-column" type="text" inputMode="numeric" pattern="[0-9]*" autoComplete="off" autoFocus maxLength={4} value={answer} onChange={event => setAnswer(event.target.value.replace(/[^0-9]/g, ''))} readOnly={busy} placeholder="?" aria-describedby="jump-help" /><button type="submit" disabled={busy || !answer}>Jump <span>↵</span></button></div>
          <p id="jump-help">Press Enter to jump · A missed jump? You can always try again.</p>
        </form> : <button className="steeple__play-again" onClick={restart}>Play again ↻</button>}
      </section>
    </main>
  )
}
