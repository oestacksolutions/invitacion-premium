import { useRef, useState } from 'react'

// Melodía generada con WebAudio, igual que la referencia.
// NOTA: en un cliente real se usa un archivo mp3 (<audio loop>) con la canción elegida;
// esta melodía sintética es solo para que la demo no dependa de ningún archivo.
const escala = [293.66, 329.63, 369.99, 440, 493.88, 587.33, 659.25]
const melodia = [0, 2, 4, 2, 3, 1, 2, 0, 0, 2, 4, 5, 4, 3, 2, 1]
const paso = 0.45

export function useMusica() {
  const ctx = useRef(null)
  const timer = useRef(null)
  const [on, setOn] = useState(false)
  const [error, setError] = useState(false)

  const nota = (f, t) => {
    const c = ctx.current
    const o = c.createOscillator()
    const g = c.createGain()
    o.type = 'triangle'
    o.frequency.value = f
    g.gain.setValueAtTime(0, t)
    g.gain.linearRampToValueAtTime(0.11, t + 0.02)
    g.gain.exponentialRampToValueAtTime(0.0001, t + 1.5)
    o.connect(g)
    g.connect(c.destination)
    o.start(t)
    o.stop(t + 1.6)
  }
  const ciclo = () => {
    const t = ctx.current.currentTime + 0.05
    melodia.forEach((m, i) => nota(escala[m], t + i * paso))
  }

  const alternar = () => {
    try {
      if (!on) {
        ctx.current = ctx.current || new (window.AudioContext || window.webkitAudioContext)()
        ctx.current.resume?.()
        ciclo()
        timer.current = setInterval(ciclo, melodia.length * paso * 1000)
        setOn(true)
      } else {
        clearInterval(timer.current)
        ctx.current.suspend?.()
        setOn(false)
      }
    } catch {
      setError(true)
    }
  }
  return { on, error, alternar }
}

export default function Musica({ on, error, onClick }) {
  return (
    <button className="musica" id="musica" aria-pressed={on} onClick={onClick}>
      {error ? 'Sin audio en este navegador' : on ? 'Música: pausar' : 'Música: activar'}
    </button>
  )
}
