# Plataforma accesible · Interfaz

<img src="docs/banner.svg" width="100%" alt="Plataforma para personas ciegas: acceso por voz, rostro o contraseña en braille.">

<p>
<img src="docs/tec/react.svg" height="36" alt="React">
<img src="docs/tec/tailwind.svg" height="36" alt="Tailwind">
<img src="docs/tec/javascript.svg" height="36" alt="JavaScript">
<img src="docs/tec/vite.svg" height="36" alt="Vite">
<img src="docs/tec/vercel.svg" height="36" alt="Vercel">
</p>

[![Pruebas](https://github.com/Aless0307/plataforma-accesible-frontend/actions/workflows/pruebas.yml/badge.svg)](https://github.com/Aless0307/plataforma-accesible-frontend/actions/workflows/pruebas.yml)

## Descripción

Interfaz de una plataforma web para que personas ciegas practiquen lógica de programación. El sistema lee cada problema en voz alta, recibe la respuesta hablada y presenta una explicación y una calificación.

**[Demostración en línea](https://daw-frontend.vercel.app)**. El [servidor](https://github.com/Aless0307/plataforma-accesible-backend) no está publicado actualmente, por lo que la demostración permite recorrer la interfaz, pero no iniciar sesión.

<img src="docs/captura.png" width="100%" alt="Pantalla de acceso con las instrucciones de teclado para activar el asistente de voz.">

## Accesibilidad

- Acceso por voz, reconocimiento facial o contraseña en braille.
- Activación del micrófono e interrupción de los audios con el teclado, sin necesidad de localizar botones en la pantalla.
- Contraseña en braille dictada mediante los puntos de cada carácter. El sistema confirma los puntos, pero no pronuncia el carácter.
- Correo electrónico dictado en voz alta, con símbolos, letras y números hablados.
- Instrucciones y avisos en audio. Los más frecuentes están pregrabados en `public/audio` para reducir la espera.

## Recorrido de un ejercicio

1. La persona elige practicar, escuchar su progreso o salir.
2. Indica la dificultad: básica, intermedia o avanzada.
3. La plataforma lee el problema.
4. La persona mantiene presionada la tecla Enter y explica su solución.
5. El servidor evalúa la respuesta y la plataforma lee el análisis y la calificación.

## Aspectos técnicos

| Aspecto             | Solución                                                                                           |
| :------------------ | :------------------------------------------------------------------------------------------------- |
| Entrada de voz      | API de reconocimiento de voz del navegador                                                         |
| Salida de voz       | Audios pregrabados y Amazon Polly o Google Text-to-Speech desde el servidor                        |
| Correos dictados    | Conversión de frases como «ana punto lopez arroba gmail punto com» en `src/utils/correoDictado.js` |
| Flujo del ejercicio | Estados definidos que determinan qué comandos de voz se aceptan                                    |
| Sesión              | Token JWT, con rutas protegidas y comprobación de vencimiento                                      |

## Instalación

Requiere Node.js 20 o superior.

```bash
npm install
npm run dev
```

De forma predeterminada, la aplicación se conecta a `http://localhost:8003`. La dirección se modifica con la variable `VITE_API_URL` en un archivo `.env`.

## Pruebas

```bash
npm run lint
npm test
```

Las pruebas comprueban la conversión de correos dictados. En cada cambio también se verifica la compilación.

## Estructura

| Ruta              | Contenido                                                    |
| :---------------- | :----------------------------------------------------------- |
| `src/pages/`      | Acceso, registro y secciones con sesión iniciada             |
| `src/components/` | Grabación de voz, captura del rostro y contraseña en braille |
| `src/context/`    | Sesión y navegación por voz                                  |
| `src/services/`   | Reproducción de audio y comunicación con el servidor         |
| `src/utils/`      | Sesión, peticiones y correos dictados                        |
| `public/audio/`   | Audios pregrabados                                           |

## Limitaciones

- El reconocimiento de voz depende del navegador; funciona principalmente en Chrome y Edge.
- Durante el registro, la contraseña se conserva en `sessionStorage` hasta cerrar la pestaña.
- No se ha evaluado con un grupo amplio de personas ciegas.

## Autor

Alessandro Atilano Hernández · [GitHub](https://github.com/Aless0307)
