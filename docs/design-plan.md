# Plan de diseño: Blitz v3

Sujeto: entrenamiento diario de cálculo y memoria para un ingeniero industrial, 15 min al día, en iPhone y Mac. Trabajo de la interfaz: leer el número al instante y ver cómo sube el nivel.

## Idea central: la marea
El color que llena la pantalla **es** tu nivel (1 a 20).
- Inicio: cada juego es una banda cuyo color llega hasta tu nivel. Una marca indica dónde empezaste (diagnóstico).
- Jugando: el color sube desde abajo cuando aciertas y baja cuando fallas. La dificultad adaptativa se ve, no solo se siente.
- Lluvia: la marea es el agua. Más nivel, menos distancia de caída.
- Resultado: la superficie toma la forma de tu partida.

## Color
| Token | Hex | Uso |
|---|---|---|
| tinta | #14203C | texto, botón principal, error |
| blanco | #FFFFFF | fondo de inicio, teclas, acierto |
| Ráfaga | #FFC229 / claro #FFF0C7 | chispa |
| Objetivo | #FF8568 / claro #FFE0D8 | diana |
| Lluvia | #5CC8EA / claro #D6F1FA | agua |
| Eco | #B9A2F8 / claro #EBE5FE | onda |

Acierto es blanco y error es tinta en los 4 juegos. No depende de distinguir rojo y verde.

## Tipografía
- Barlow Condensed 600/700: números y títulos. Viene de la señalética de carreteras y placas: cifras altas, claras y compactas, así caben a 88 px en un iPhone.
- Barlow 500/600: texto. Escala 15 / 18 / 24 / 40 / 88.
- Incluidas en la carpeta (licencia OFL), funcionan sin internet.

## Layout
```
iPhone, inicio          iPhone, juego          Mac, inicio
Blitz        sonido     salir  nivel   60      Blitz     |████████ Ráfaga
3 días   L M M J V S D       siguiente         racha     |█████ Objetivo
██████████ Ráfaga            48 × 7            semana    |███████████ Lluvia
██████ Objetivo             [ 336 ]            entrenar  |███ Eco
████████████ Lluvia     ~~~~~marea~~~~~~       progreso  |
████ Eco                teclado
[ Empezar entreno ]
```
Texto alineado a la izquierda; al centro solo lo que se está resolviendo.

## Interacción
- Ráfaga: cola visible (ves la operación siguiente), combo y puntos que saltan de la respuesta.
- Objetivo: arrastra un número sobre otro o tócalos. El anillo se cierra al acercarte.
- Lluvia: gotas de agua con volumen (translúcidas, brillo y luz refractada) que salpican al resolverse o caer; la oscura limpia la pantalla.
- Objetivo: la solución queda en pantalla hasta pulsar Continuar.
- Eco: cada casilla o número emite una onda. Eliges posiciones o números al empezar.
- Movimiento solo como respuesta a una acción, más un único momento propio: la curva del resultado. Respeta "reducir movimiento".

## Revisión contra lo genérico
- v2 (gris frío, un azul, teclas con borde) parecía una utilidad cualquiera: se reemplaza por color con significado.
- Descarté tarjetas redondeadas para elegir juego: son bandas de borde a borde que muestran un dato.
- Descarté modo oscuro con acento neón, sombras y degradados.
- Descarté verde/rojo para acierto/error.
- Quité la columna de combo de v2: competía con la marea.
