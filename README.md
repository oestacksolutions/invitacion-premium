# Demo invitación de boda · Plan Premium (OESTACK)

Una sola página React + Vite que muestra qué incluye el plan Premium. Sin backend. Todo es ficticio y de ejemplo.

## Correrlo

```bash
npm install
cp .env.example .env   # y poné el WhatsApp de ejemplo
npm run dev            # desarrollo
npm run build          # build en dist/
npm run lint           # oxlint
```

## Cambiar los datos de la boda

Todo está en `src/data/boda.js`: novios, fecha, lugares, textos, fotos, dress code, alias y regalos, hashtag y mensajes de WhatsApp. El número sale de la variable `VITE_WHATSAPP` (formato internacional, sin `+`). El `.env` no se sube al repo.

## Qué es de demo

- Barra superior "Demo · Plan Premium" con el botón "Qué incluye".
- Fotos de ejemplo (degradados) y datos inventados.
- La música es una melodía generada con WebAudio; en un cliente real se usa un mp3.
- El diseño replica `docs/referencia/premium.html` (fuente de verdad visual).

## Despliegue

`vercel.json` ya trae las cabeceras de seguridad. Dominio previsto: `demo-invitacion.oestack.com`. No olvides cargar `VITE_WHATSAPP` en las variables de entorno de Vercel.
