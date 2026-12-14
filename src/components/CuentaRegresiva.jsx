import { useEffect, useState } from 'react'
import Panel from './Panel.jsx'
import { boda } from '../data/boda.js'

const meta = new Date(boda.objetivo).getTime()
const dos = (n) => String(n).padStart(2, '0')

function restante() {
  const s = Math.floor(Math.max(0, meta - Date.now()) / 1000)
  return [Math.floor(s / 86400), Math.floor((s % 86400) / 3600), Math.floor((s % 3600) / 60), s % 60]
}

export default function CuentaRegresiva() {
  const [v, setV] = useState(restante)
  useEffect(() => {
    const t = setInterval(() => setV(restante()), 1000)
    return () => clearInterval(t)
  }, [])
  const items = [
    [v[0], 'días'],
    [dos(v[1]), 'horas'],
    [dos(v[2]), 'min'],
    [dos(v[3]), 'seg'],
  ]
  return (
    <Panel id="cuenta">
      <p className="eyebrow">Falta poco</p>
      <h2>La cuenta regresiva</h2>
      <div className="cuenta" role="timer" aria-label="Tiempo que falta para la boda">
        {items.map(([n, l]) => (
          <div key={l}>
            <b>{n}</b>
            <span>{l}</span>
          </div>
        ))}
      </div>
    </Panel>
  )
}
