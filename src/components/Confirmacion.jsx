import Panel from './Panel.jsx'
import { boda } from '../data/boda.js'

export default function Confirmacion() {
  return (
    <Panel id="confirmar" forma="arco" ramita esquinas>
      <p className="eyebrow">Asistencia</p>
      <h2>¿Nos acompañás?</h2>
      <p>{boda.confirmacion.limite}</p>
      <a className="boton lleno" href={boda.confirmacion.si} target="_blank" rel="noopener">
        Confirmar por WhatsApp
      </a>
      <br />
      <a className="boton" href={boda.confirmacion.no} target="_blank" rel="noopener">
        No podemos ir
      </a>
    </Panel>
  )
}
