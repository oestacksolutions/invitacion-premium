import { useEffect, useState } from 'react'
import { Mono } from './Simbolos.jsx'
import { boda } from '../data/boda.js'

// Portada de pantalla completa: dos hojas que se abren como puertas, cinta y moño.
export default function Portada({ abierta, onAbrir }) {
  const [fin, setFin] = useState(false)

  useEffect(() => {
    if (!abierta) return
    const t = setTimeout(() => setFin(true), 1900)
    return () => clearTimeout(t)
  }, [abierta])

  const clase = ['puerta', abierta && 'abierta', fin && 'fin'].filter(Boolean).join(' ')
  const alAbrir = () => {
    if (!abierta) onAbrir()
  }
  const alTeclear = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      alAbrir()
    }
  }

  return (
    <div
      className={clase}
      id="puerta"
      role="button"
      tabIndex={0}
      aria-label={`${boda.novios} ${boda.fechaCorta} Tocá para abrir`}
      onClick={alAbrir}
      onKeyDown={alTeclear}
    >
      <div className="hoja izq"></div>
      <div className="hoja der"></div>
      <div className="pt arriba">
        <p className="n">{boda.novios}</p>
        <p className="e">{boda.fechaCorta}</p>
      </div>
      <div className="cinta"></div>
      <Mono />
      <div className="pt abajo">
        <p className="toca">Tocá para abrir</p>
      </div>
    </div>
  )
}
