// Datos de la boda. TODO es ficticio (ejemplo de la demo Premium de OESTACK).
// Para un cliente real, cambiá solo este archivo y la variable VITE_WHATSAPP.

const q = (s) => encodeURIComponent(s)

// Número de WhatsApp (formato internacional sin "+"). Sale de VITE_WHATSAPP; ver .env.example.
export const WHATSAPP = import.meta.env.VITE_WHATSAPP || ''
const wa = (texto) => `https://wa.me/${WHATSAPP}?text=${q(texto)}`

export const boda = {
  novios: 'Camila & Joaquín',
  fechaCorta: '20 · 03 · 2027',
  fechaLarga: 'Sábado 20 de marzo de 2027 · 18:00 hs',
  // Objetivo de la cuenta regresiva
  objetivo: '2027-03-20T18:00:00-03:00',
  dominio: 'camilayjoaquin.com.ar',
  hashtag: '#CamiYJoaco',
  historia:
    'Nos conocimos en 2019 en una terraza de Morón y desde entonces no paramos de reírnos. Queremos celebrarlo con vos.',

  ceremonia: {
    hora: '18:00 hs',
    lugar: 'Parroquia Nuestra Señora del Carmen',
    direccion: 'Ituzaingó, Buenos Aires',
    mapa: 'https://www.google.com/maps/search/?api=1&query=Parroquia+Nuestra+Senora+del+Carmen+Ituzaingo',
  },
  recepcion: {
    hora: '20:00 hs',
    lugar: 'Quinta Los Aromos',
    direccion: 'Camino de los Aromos 450, Ituzaingó',
    mapa: 'https://www.google.com/maps/search/?api=1&query=Quinta+Los+Aromos+Ituzaingo',
  },
  calendario:
    'https://calendar.google.com/calendar/render?action=TEMPLATE&text=Boda+de+Camila+y+Joaquin&dates=20270320T210000Z/20270321T060000Z&location=Parroquia+Nuestra+Senora+del+Carmen,+Ituzaingo',

  fotos: [
    { fondo: 'linear-gradient(160deg,#c9c3a4,#6f7a5e)', texto: 'Cómo nos conocimos' },
    { fondo: 'linear-gradient(160deg,#f1ebdc,#8f9a7e)', texto: 'Nuestro primer viaje' },
    { fondo: 'linear-gradient(160deg,#b8b394,#4a5240)', texto: 'La mudanza juntos' },
    { fondo: 'linear-gradient(160deg,#e6dfc8,#7d8870)', texto: 'La propuesta' },
    { fondo: 'linear-gradient(160deg,#d7d1b5,#5a6450)', texto: 'Con la familia' },
    { fondo: 'linear-gradient(160deg,#f1ebdc,#a8a07f)', texto: 'Hoy, tu foto acá' },
  ],

  dressCode: {
    titulo: 'Formal, en tonos tierra',
    texto: 'Verdes, salvias, cremas y tonos tierra. El blanco queda para la novia.',
    colores: ['#4a5240', '#8f9a7e', '#c9c3a4', '#f1ebdc', '#b59a7a'],
    nota: 'Zapatos cómodos: se baila hasta tarde.',
    info: 'Estacionamiento en la quinta. Remises en la puerta hasta las 4. Si llueve, la fiesta sigue bajo techo.',
  },

  regalos: {
    alias: 'camila.joaquin.boda',
    lista: [
      'Juego de living para la casa nueva',
      'Experiencia: cena para dos',
      'Aporte para la luna de miel',
    ],
  },

  enlaces: {
    playlist: 'https://open.spotify.com',
    instagram: 'https://www.instagram.com',
  },

  confirmacion: {
    limite: 'Confirmá antes del 6 de marzo así te guardamos tu lugar.',
    si: wa('Hola! Somos la familia Pérez y confirmamos que vamos a la boda de Camila y Joaquín.'),
    no: wa('Hola! Soy Lucía Pérez y lamentablemente no puedo ir a la boda de Camila y Joaquín.'),
  },

  plan: {
    nombre: 'Plan Premium',
    incluye: [
      'Todo lo del plan Estándar',
      'Hasta 8 secciones (esta demo usa 8)',
      'Cuenta regresiva, galería y botón para agregar al calendario',
      'Animaciones sutiles',
      'Botones interactivos y enlaces (playlist, Instagram)',
      'Música de fondo opcional con control',
      '$200.000 ARS',
    ],
  },
}
