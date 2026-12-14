import { useRef } from 'react'
import Panel from './Panel.jsx'
import { boda } from '../data/boda.js'

export default function Galeria() {
  const ref = useRef(null)
  const mover = (d) => ref.current.scrollBy({ left: d * ref.current.clientWidth * 0.7, behavior: 'smooth' })
  const alTeclear = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      mover(1)
    }
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      mover(-1)
    }
  }
  return (
    <Panel id="galeria" forma="arco" ramita esquinas>
      <p className="eyebrow">Galería</p>
      <h2>Nuestra historia</h2>
      <p className="nota">Fotos de ejemplo. Acá van las tuyas.</p>
      <div
        className="carrusel"
        id="carrusel"
        ref={ref}
        tabIndex={0}
        aria-label="Galería de fotos, usá las flechas del teclado"
        onKeyDown={alTeclear}
      >
        {boda.fotos.map((f) => (
          <div className="pol" key={f.texto}>
            <div className="foto" style={{ background: f.fondo }}></div>
            <p>{f.texto}</p>
          </div>
        ))}
      </div>
      <div className="flechas">
        <button aria-label="Foto anterior" onClick={() => mover(-1)}>
          &larr;
        </button>
        <button aria-label="Foto siguiente" onClick={() => mover(1)}>
          &rarr;
        </button>
      </div>
    </Panel>
  )
}
