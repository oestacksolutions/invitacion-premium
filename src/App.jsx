import { useEffect, useState } from 'react'
import { Simbolos } from './components/Simbolos.jsx'
import Portada from './components/Portada.jsx'
import BarraDemo from './components/BarraDemo.jsx'
import Bienvenida from './components/Bienvenida.jsx'
import CuentaRegresiva from './components/CuentaRegresiva.jsx'
import CeremoniaFiesta from './components/CeremoniaFiesta.jsx'
import Galeria from './components/Galeria.jsx'
import DressCode from './components/DressCode.jsx'
import Regalos from './components/Regalos.jsx'
import Enlaces from './components/Enlaces.jsx'
import Confirmacion from './components/Confirmacion.jsx'
import Musica, { useMusica } from './components/Musica.jsx'
import { boda } from './data/boda.js'

export default function App() {
  const [abierta, setAbierta] = useState(false)
  const musica = useMusica()

  // Mientras la portada está cerrada, el scroll queda bloqueado.
  useEffect(() => {
    document.body.classList.toggle('cerrado', !abierta)
  }, [abierta])

  const abrir = () => {
    setAbierta(true)
    window.scrollTo(0, 0)
    if (!musica.on) musica.alternar() // el primer toque inicia la música
  }

  return (
    <>
      <Simbolos />
      <Portada abierta={abierta} onAbrir={abrir} />
      <div className="col">
        <BarraDemo />
        <main>
          <Bienvenida />
          <CuentaRegresiva />
          <CeremoniaFiesta />
          <Galeria />
          <DressCode />
          <Regalos />
          <Enlaces />
          <Confirmacion />
          <footer className="pie">
            Invitación hecha por OESTACK
            <br />
            {boda.dominio}
          </footer>
          <Musica on={musica.on} error={musica.error} onClick={musica.alternar} />
        </main>
      </div>
    </>
  )
}
