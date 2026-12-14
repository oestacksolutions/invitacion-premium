import Panel from './Panel.jsx'
import { boda } from '../data/boda.js'

export default function Bienvenida() {
  return (
    <Panel id="bienvenida" forma="ovalo" ramita esquinas reveal={false}>
      <p className="eyebrow">Te invitamos a nuestra boda</p>
      <h1 className="nombre">{boda.novios}</h1>
      <p className="fecha-g">{boda.fechaCorta}</p>
      <p style={{ marginTop: 14, maxWidth: 290, marginLeft: 'auto', marginRight: 'auto' }}>{boda.historia}</p>
      <div className="acceso">
        <p>Hemos reservado</p>
        <p className="cupos">tu lugar</p>
        <hr />
        <p className="fecha">{boda.fechaLarga}</p>
      </div>
      <p className="hint">Deslizá para ver los detalles</p>
    </Panel>
  )
}
