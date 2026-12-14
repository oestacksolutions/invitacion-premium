// Extrae CSS y SVG de docs/referencia/premium.html y genera src/styles.css y src/components/Simbolos.jsx.
// Se corre una sola vez; los archivos generados son los que se mantienen a mano después.
import { readFileSync, writeFileSync } from 'node:fs'
const html = readFileSync('docs/referencia/premium.html', 'utf8')
const css = html.match(/<style>([\s\S]*?)<\/style>/)[1].trim()
writeFileSync('src/styles.css', css + '\n')

const jsx = (s) =>
  s
    .replace(/stroke-width=/g, 'strokeWidth=')
    .replace(/stroke-linecap=/g, 'strokeLinecap=')
    .replace(/stroke-linejoin=/g, 'strokeLinejoin=')
    .replace(/stroke-opacity=/g, 'strokeOpacity=')
    .replace(/stop-color=/g, 'stopColor=')
    .replace(/\s*\n\s*/g, '')
const sym = (id) => {
  const ini = html.indexOf(`<symbol id="${id}" viewBox="`)
  const fin = html.indexOf('</symbol>', ini)
  const cab = html.slice(ini, fin)
  const vb = cab.match(/viewBox="([^"]+)"/)[1]
  const cuerpo = cab.slice(cab.indexOf('>') + 1)
  return `<symbol id="${id}" viewBox="${vb}">${jsx(cuerpo)}</symbol>`
}
const mono = jsx(html.match(/<svg class="mono"[^>]*>([\s\S]*?)<\/svg>/)[1])
const out = `// Generado desde docs/referencia/premium.html (scripts/extraer-referencia.mjs)
export function Simbolos() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        ${['guir', 'esq', 'ram', 'ven'].map(sym).join('\n        ')}
      </defs>
    </svg>
  )
}

export function Ramita() {
  return (
    <svg className="ram" aria-hidden="true">
      <use href="#ram" />
    </svg>
  )
}

export function Esquinas() {
  return (
    <>
      <svg className="esq i" aria-hidden="true">
        <use href="#esq" />
      </svg>
      <svg className="esq d" aria-hidden="true">
        <use href="#esq" />
      </svg>
    </>
  )
}

export function Salon() {
  return (
    <svg className="ven" viewBox="0 0 300 130" role="img" aria-label="Dibujo del salón">
      <use href="#ven" />
    </svg>
  )
}

export function Mono() {
  return (
    <svg className="mono" viewBox="0 0 240 150" aria-hidden="true">
      ${mono}
    </svg>
  )
}

export function Ornamento() {
  return (
    <div className="sep" aria-hidden="true">
      <i></i>
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1">
        <circle cx="12" cy="12" r="2" />
        <ellipse cx="12" cy="5" rx="2" ry="3.4" />
        <ellipse cx="12" cy="19" rx="2" ry="3.4" />
        <ellipse cx="5" cy="12" rx="3.4" ry="2" />
        <ellipse cx="19" cy="12" rx="3.4" ry="2" />
      </svg>
      <i></i>
    </div>
  )
}
`
writeFileSync('src/components/Simbolos.jsx', out)
