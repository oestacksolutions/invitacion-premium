import { useEffect, useRef, useState } from 'react'
import { Ramita, Esquinas } from './Simbolos.jsx'

// Panel crema. forma: 'arco' | 'ovalo' | 'rect'. Los arcos/óvalos llevan ramita arriba;
// `esquinas` agrega las dos ramas inferiores. `reveal` anima la entrada al hacer scroll.
export default function Panel({ id, forma = 'rect', ramita = false, esquinas = false, reveal = true, children }) {
  const ref = useRef(null)
  const [pre, setPre] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!reveal || !el || !('IntersectionObserver' in window)) return
    if (el.getBoundingClientRect().top <= window.innerHeight) return
    setPre(true)
    const io = new IntersectionObserver(
      (en) =>
        en.forEach((x) => {
          if (x.isIntersecting) {
            setPre(false)
            io.disconnect()
          }
        }),
      { threshold: 0.15 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [reveal])

  const clase = ['p', forma, reveal && 'rv', pre && 'pre'].filter(Boolean).join(' ')
  return (
    <section ref={ref} className={clase} id={id}>
      {ramita && <Ramita />}
      {children}
      {esquinas && <Esquinas />}
    </section>
  )
}
