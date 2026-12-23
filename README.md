# Catálogo de Videojuegos

Proyecto web del bloque de Querétaro: un catálogo de videojuegos con
buscador y guía del orden de la historia de cada saga.

## Qué hace

- **Buscador en tiempo real**: busca por nombre, saga, género o
  plataforma (funciona con o sin acentos: `ragnarok` encuentra
  *God of War Ragnarök*).
- **Filtro por saga**: God of War, Halo, Resident Evil, Grand Theft
  Auto, The Legend of Zelda, Assassin's Creed, The Witcher, Red Dead
  Redemption, Hollow Knight y Minecraft.
- **Guía de orden**: cada tarjeta muestra el lugar del juego dentro
  de la historia de su saga, y puedes ordenar por historia, año de
  lanzamiento o nombre.
- **Diseño adaptable**: se ve bien en computadora y en celular.

## Cómo probarlo

Abre `index.html` en tu navegador. No necesita servidor ni instalar
nada: son solo tres archivos (`index.html`, `estilos.css` y
`script.js`).

## Cómo agregar más juegos

En `script.js`, dentro de la lista `JUEGOS`, copia un bloque
`{ ... }` y cambia sus datos:

```js
{ titulo: "Nombre del juego", saga: "Saga", anio: 2024,
  plataforma: "PC", genero: "Acción", orden: 1,
  descripcion: "Una descripción corta." },
```

El buscador y el filtro de sagas se actualizan solos.
