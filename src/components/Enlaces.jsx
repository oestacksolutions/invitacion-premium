import Panel from './Panel.jsx'
import { boda } from '../data/boda.js'

export default function Enlaces() {
  return (
    <Panel id="enlaces">
      <p className="eyebrow">Para ir entrando en clima</p>
      <h2>La música y las fotos</h2>
      <div className="links">
        <a className="boton" href={boda.enlaces.playlist} target="_blank" rel="noopener">
          Playlist de la fiesta
        </a>
      </div>
    </Panel>
  )
}
