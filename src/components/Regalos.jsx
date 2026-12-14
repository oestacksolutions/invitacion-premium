import { useState } from 'react'
import Panel from './Panel.jsx'
import { boda } from '../data/boda.js'

export default function Regalos() {
  const [texto, setTexto] = useState('Copiar alias')
  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(boda.regalos.alias)
      setTexto('¡Copiado!')
      setTimeout(() => setTexto('Copiar alias'), 1800)
    } catch {
      setTexto('Copialo a mano')
    }
  }
  return (
    <Panel id="regalos">
      <p className="eyebrow">Regalos</p>
      <h2>Tu presencia es lo mejor</h2>
      <p>Si querés hacernos un regalo, nos ayudás a armar nuestro hogar.</p>
      <div className="alias" id="alias">
        {boda.regalos.alias}
      </div>
      <br />
      <button className="boton" onClick={copiar}>
        {texto}
      </button>
      <ul className="lista-r">
        {boda.regalos.lista.map((r) => (
          <li key={r}>{r}</li>
        ))}
      </ul>
    </Panel>
  )
}
