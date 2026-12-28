# Blitz v5

Botón Pausa en los 4 juegos (o tecla P / Esc). La partida queda congelada y tapada.

Cambios sobre v3: la solución de Objetivo espera "Continuar" y las gotas de Lluvia son nuevas.

```
v5/
├── index.html             abre este archivo
├── manifest.webmanifest   datos para instalarla como app
├── sw.js                  copia para usar sin internet (sube la versión al publicar cambios)
├── src/
│   ├── estilo.css
│   ├── nucleo.js          datos, dificultad adaptativa, sonido
│   ├── operaciones.js     escalera de 20 niveles
│   ├── consejos.js        consejos al terminar
│   ├── ajustes.js         velocidad, duración y dificultad por juego
│   ├── partida.js         entrada y resultado comunes
│   ├── rafaga.js  objetivo.js  lluvia.js  eco.js
│   └── inicio.js
├── assets/fuentes, assets/iconos
└── docs/design-plan.md, consejos-fuentes.md, capturas.png
```

## Abrir
- Mac: descomprime y haz doble clic en `index.html`. Se puede jugar con el teclado.
- iPhone: necesita estar publicada en https (GitHub Pages). Luego, en Safari: Compartir, Agregar a inicio.

## Dificultad (nivel 1 a 20, en los 4 juegos)
- La primera partida de cada juego empieza en 1 y sube rápido: ese es tu punto de partida.
- Las siguientes empiezan por debajo de tu nivel (Objetivo 1, los demás 2) y se ajustan con cada respuesta.
- El nivel guardado sale de la segunda mitad de la partida y no baja más de 1,5 por partida.

| Juego | Sube | Baja | Qué cambia |
|---|---|---|---|
| Ráfaga | acierto, más si es rápido | error | operación |
| Objetivo | estrellas | ver solución | cantidad de números, pasos y signos |
| Lluvia | gota resuelta, más si está alta | gota perdida o error | operación, velocidad, cantidad de gotas y altura del agua |
| Eco | secuencia correcta | error | largo, velocidad y cuadrícula de 4×4 desde el nivel 11 |

Eco guarda un nivel separado para posiciones y para números.

## Datos
Guardados en el dispositivo. Importar acepta respaldos de v2.
