import Panel from './Panel.jsx'
import { Salon, Ornamento } from './Simbolos.jsx'
import { boda } from '../data/boda.js'

function Lugar({ titulo, datos, lleno }) {
  return (
    <div className="lugar">
      <h3>
        {titulo} · {datos.hora}
      </h3>
      <p>
        {datos.lugar}
        <br />
        {datos.direccion}
      </p>
      <a className={lleno ? 'boton lleno' : 'boton'} href={datos.mapa} target="_blank" rel="noopener">
        Cómo llegar
      </a>
    </div>
  )
}

export default function CeremoniaFiesta() {
  return (
    <Panel id="donde" forma="arco" ramita esquinas>
      <p className="eyebrow">Dónde y cuándo</p>
      <h2>Ceremonia y fiesta</h2>
      <Salon />
      <Lugar titulo="Ceremonia" datos={boda.ceremonia} />
      <Ornamento />
      <Lugar titulo="Recepción" datos={boda.recepcion} lleno />
      <a className="boton" href={boda.calendario} target="_blank" rel="noopener">
        Agregar al calendario
      </a>
    </Panel>
  )
}
