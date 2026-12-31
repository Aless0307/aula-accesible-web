# Plataforma accesible · Interfaz

<img src="docs/banner.svg" width="100%" alt="Plataforma para personas ciegas: acceso por voz, rostro o contraseña en braille.">

<p>
<img src="docs/tec/react.svg" height="36" alt="React">
<img src="docs/tec/tailwind.svg" height="36" alt="Tailwind">
<img src="docs/tec/javascript.svg" height="36" alt="JavaScript">
<img src="docs/tec/vite.svg" height="36" alt="Vite">
<img src="docs/tec/vercel.svg" height="36" alt="Vercel">
</p>

## Descripción

Interfaz de una plataforma web para que personas ciegas practiquen lógica de programación. El sistema lee cada problema en voz alta, recibe la respuesta hablada y presenta una explicación y una calificación.

**[Demostración en línea](https://daw-frontend.vercel.app)**. El [servidor](https://github.com/Aless0307/plataforma-accesible-backend) no está publicado actualmente, por lo que la demostración permite recorrer la interfaz, pero no iniciar sesión.

## Accesibilidad

- Acceso por voz, reconocimiento facial o contraseña en braille.
- La contraseña en braille se dicta indicando los puntos de cada carácter. El sistema confirma los puntos, pero no pronuncia el carácter.
- Las instrucciones y los avisos se reproducen en audio. Los más frecuentes están pregrabados en `public/audio` para reducir la espera.

## Instalación

```bash
npm install
npm run dev
```

De forma predeterminada, la aplicación se conecta a `http://localhost:8003`. La dirección se modifica con la variable `VITE_API_URL` en un archivo `.env`.

## Autor

Alessandro Atilano Hernández · [GitHub](https://github.com/Aless0307)
