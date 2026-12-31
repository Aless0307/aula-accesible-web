# Plataforma para personas ciegas · Interfaz

<img src="docs/banner.svg" width="100%" alt="Plataforma para personas ciegas: se entra con la voz, el rostro o una contraseña en braille.">

<p>
<img src="docs/tec/react.svg" height="36" alt="React">
<img src="docs/tec/tailwind.svg" height="36" alt="Tailwind">
<img src="docs/tec/javascript.svg" height="36" alt="JavaScript">
<img src="docs/tec/vite.svg" height="36" alt="Vite">
<img src="docs/tec/vercel.svg" height="36" alt="Vercel">
</p>

Una web para que personas ciegas practiquen lógica de programación. La página lee el problema en voz alta, la persona responde hablando y una IA le explica qué estuvo bien, qué falló y le pone calificación.

**[Ver la página](https://daw-frontend.vercel.app)** · El servidor está en [daw_backend](https://github.com/Aless0307/daw_backend). Ya no está publicado, así que en la demo se puede recorrer la interfaz, pero no iniciar sesión.

## Pensada para usarse sin verla

- Se puede entrar con la voz, con el rostro o con una contraseña en braille.
- La contraseña en braille se dicta: la persona dice qué puntos forman cada letra, "siguiente" para confirmarla y "borrar" si se equivoca. La página repite los puntos, nunca la letra.
- Las instrucciones y los avisos tienen audio. Los más usados ya vienen grabados en `public/audio`, para que suenen sin esperar al servidor.

## Cómo correrlo

```bash
npm install
npm run dev
```

Por defecto busca el servidor en `http://localhost:8003`. Para usar otro, crea un archivo `.env` con `VITE_API_URL=https://tu-servidor`.
