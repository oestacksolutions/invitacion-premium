import Panel from './Panel.jsx'
import { boda } from '../data/boda.js'

export default function DressCode() {
  const d = boda.dressCode
  return (
    <Panel id="dress" forma="ovalo" ramita esquinas>
      <p className="eyebrow">Dress code</p>
      <h2>{d.titulo}</h2>
      <p>{d.texto}</p>
      <div className="sw" role="img" aria-label="Colores sugeridos">
        {d.colores.map((c) => (
          <i key={c} style={{ background: c }}></i>
        ))}
      </div>
      <p className="nota">{d.nota}</p>
      <p className="nota" style={{ marginTop: 12 }}>
        {d.info}
      </p>
    </Panel>
  )
}
