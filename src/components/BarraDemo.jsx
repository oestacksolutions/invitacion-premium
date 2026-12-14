import { useState } from 'react'
import { boda } from '../data/boda.js'

export default function BarraDemo() {
  const [abierto, setAbierto] = useState(false)
  return (
    <>
      <div className="demo">
        <span>Demo · Plan Premium · {boda.dominio}</span>
        <button id="btnIncluye" aria-expanded={abierto} aria-controls="incluye" onClick={() => setAbierto(!abierto)}>
          Qué incluye
        </button>
      </div>
      <div className="incluye" id="incluye" hidden={!abierto}>
        <h3>{boda.plan.nombre}</h3>
        <ul>
          {boda.plan.incluye.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>
    </>
  )
}
