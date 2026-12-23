/* ============================================================
   Catálogo de Videojuegos
   Para agregar un juego nuevo, copia un bloque { ... } de la
   lista JUEGOS y cambia sus datos. El campo "orden" es el lugar
   del juego dentro de la historia de su saga (1 = el primero
   que conviene jugar). El buscador y los filtros se actualizan
   solos, no hay que tocar nada más.
   ============================================================ */

const JUEGOS = [
  // ---------- God of War (orden cronológico de la historia) ----------
  { titulo: "God of War: Ascension", saga: "God of War", anio: 2013, plataforma: "PS3", genero: "Acción", orden: 1, descripcion: "Kratos se rebela contra Ares y rompe su juramento con los dioses." },
  { titulo: "God of War: Chains of Olympus", saga: "God of War", anio: 2008, plataforma: "PSP", genero: "Acción", orden: 2, descripcion: "Kratos sirve a los dioses mientras el sol desaparece del cielo." },
  { titulo: "God of War", saga: "God of War", anio: 2005, plataforma: "PS2", genero: "Acción", orden: 3, descripcion: "Kratos busca la caja de Pandora para matar a Ares, el dios de la guerra." },
  { titulo: "God of War: Betrayal", saga: "God of War", anio: 2007, plataforma: "Móvil", genero: "Acción", orden: 4, descripcion: "Aventura portátil: Kratos persigue a un asesino enviado por los dioses." },
  { titulo: "God of War: Ghost of Sparta", saga: "God of War", anio: 2010, plataforma: "PSP", genero: "Acción", orden: 5, descripcion: "Kratos busca a su hermano Deimos, dado por muerto." },
  { titulo: "God of War II", saga: "God of War", anio: 2007, plataforma: "PS2", genero: "Acción", orden: 6, descripcion: "Traicionado por Zeus, Kratos viaja en el tiempo para cambiar su destino." },
  { titulo: "God of War III", saga: "God of War", anio: 2010, plataforma: "PS3", genero: "Acción", orden: 7, descripcion: "La guerra final contra el Olimpo y el enfrentamiento con Zeus." },
  { titulo: "God of War (2018)", saga: "God of War", anio: 2018, plataforma: "PS4", genero: "Acción / RPG", orden: 8, descripcion: "Años después, Kratos vive en tierras nórdicas con su hijo Atreus." },
  { titulo: "God of War Ragnarök", saga: "God of War", anio: 2022, plataforma: "PS4 / PS5", genero: "Acción / RPG", orden: 9, descripcion: "Padre e hijo enfrentan el fin del mundo nórdico y a Odín." },
  { titulo: "God of War Ragnarök: Valhalla", saga: "God of War", anio: 2023, plataforma: "PS4 / PS5", genero: "DLC / Roguelike", orden: 10, descripcion: "Epílogo gratuito: Kratos enfrenta su pasado en el Valhalla." },

  // ---------- Halo ----------
  { titulo: "Halo: Reach", saga: "Halo", anio: 2010, plataforma: "Xbox 360", genero: "Shooter", orden: 1, descripcion: "El equipo Noble defiende el planeta Reach antes del primer Halo." },
  { titulo: "Halo: Combat Evolved", saga: "Halo", anio: 2001, plataforma: "Xbox", genero: "Shooter", orden: 2, descripcion: "El Jefe Maestro descubre el anillo Halo y su secreto." },
  { titulo: "Halo 2", saga: "Halo", anio: 2004, plataforma: "Xbox", genero: "Shooter", orden: 3, descripcion: "La guerra llega a la Tierra y conocemos al Inquisidor." },
  { titulo: "Halo 3: ODST", saga: "Halo", anio: 2009, plataforma: "Xbox 360", genero: "Shooter", orden: 4, descripcion: "Un soldado ODST busca a su escuadrón en Nueva Mombasa." },
  { titulo: "Halo 3", saga: "Halo", anio: 2007, plataforma: "Xbox 360", genero: "Shooter", orden: 5, descripcion: "El final de la guerra contra el Covenant y el Flood." },
  { titulo: "Halo 4", saga: "Halo", anio: 2012, plataforma: "Xbox 360", genero: "Shooter", orden: 6, descripcion: "El Jefe Maestro despierta ante un enemigo Forerunner." },
  { titulo: "Halo 5: Guardians", saga: "Halo", anio: 2015, plataforma: "Xbox One", genero: "Shooter", orden: 7, descripcion: "El equipo Osiris persigue al Jefe Maestro, declarado traidor." },
  { titulo: "Halo Infinite", saga: "Halo", anio: 2021, plataforma: "Xbox Series / PC", genero: "Shooter", orden: 8, descripcion: "El Jefe Maestro lucha en el anillo Zeta Halo contra los Desterrados." },

  // ---------- Resident Evil ----------
  { titulo: "Resident Evil 0", saga: "Resident Evil", anio: 2002, plataforma: "GameCube", genero: "Survival horror", orden: 1, descripcion: "Rebecca y Billy investigan el tren y la mansión antes del primer juego." },
  { titulo: "Resident Evil", saga: "Resident Evil", anio: 1996, plataforma: "PlayStation", genero: "Survival horror", orden: 2, descripcion: "El equipo S.T.A.R.S. queda atrapado en una mansión llena de zombis." },
  { titulo: "Resident Evil 2", saga: "Resident Evil", anio: 1998, plataforma: "PlayStation", genero: "Survival horror", orden: 3, descripcion: "Leon y Claire escapan de Raccoon City infectada." },
  { titulo: "Resident Evil 3: Nemesis", saga: "Resident Evil", anio: 1999, plataforma: "PlayStation", genero: "Survival horror", orden: 4, descripcion: "Jill huye de la ciudad perseguida por la criatura Nemesis." },
  { titulo: "Resident Evil 4", saga: "Resident Evil", anio: 2005, plataforma: "GameCube", genero: "Acción / Horror", orden: 5, descripcion: "Leon rescata a la hija del presidente en un pueblo de España." },
  { titulo: "Resident Evil 5", saga: "Resident Evil", anio: 2009, plataforma: "PS3 / Xbox 360", genero: "Acción", orden: 6, descripcion: "Chris y Sheva investigan un arma biológica en África." },
  { titulo: "Resident Evil 6", saga: "Resident Evil", anio: 2012, plataforma: "PS3 / Xbox 360", genero: "Acción", orden: 7, descripcion: "Varias historias se cruzan en un brote mundial." },
  { titulo: "Resident Evil 7: Biohazard", saga: "Resident Evil", anio: 2017, plataforma: "PS4 / Xbox One / PC", genero: "Survival horror", orden: 8, descripcion: "Ethan busca a su esposa en la casa de la familia Baker." },
  { titulo: "Resident Evil Village", saga: "Resident Evil", anio: 2021, plataforma: "PS5 / Xbox Series / PC", genero: "Survival horror", orden: 9, descripcion: "Ethan busca a su hija en un pueblo dominado por monstruos." },

  // ---------- Grand Theft Auto (por época de la historia) ----------
  { titulo: "Grand Theft Auto: Vice City", saga: "Grand Theft Auto", anio: 2002, plataforma: "PS2", genero: "Mundo abierto", orden: 1, descripcion: "Tommy Vercetti construye su imperio criminal en 1986." },
  { titulo: "Grand Theft Auto: San Andreas", saga: "Grand Theft Auto", anio: 2004, plataforma: "PS2", genero: "Mundo abierto", orden: 2, descripcion: "CJ regresa a Los Santos en 1992 y levanta a su banda." },
  { titulo: "Grand Theft Auto III", saga: "Grand Theft Auto", anio: 2001, plataforma: "PS2", genero: "Mundo abierto", orden: 3, descripcion: "Claude recorre Liberty City tras una traición." },
  { titulo: "Grand Theft Auto IV", saga: "Grand Theft Auto", anio: 2008, plataforma: "PS3 / Xbox 360", genero: "Mundo abierto", orden: 4, descripcion: "Niko Bellic busca el sueño americano en Liberty City." },
  { titulo: "Grand Theft Auto V", saga: "Grand Theft Auto", anio: 2013, plataforma: "PS3 / Xbox 360", genero: "Mundo abierto", orden: 5, descripcion: "Michael, Franklin y Trevor planean grandes golpes en Los Santos." },

  // ---------- The Legend of Zelda (orden recomendado) ----------
  { titulo: "The Legend of Zelda: Skyward Sword", saga: "The Legend of Zelda", anio: 2011, plataforma: "Wii", genero: "Aventura", orden: 1, descripcion: "El origen de la leyenda: Link baja de las nubes a la superficie." },
  { titulo: "The Legend of Zelda: Ocarina of Time", saga: "The Legend of Zelda", anio: 1998, plataforma: "Nintendo 64", genero: "Aventura", orden: 2, descripcion: "Link viaja en el tiempo para detener a Ganondorf." },
  { titulo: "The Legend of Zelda: Majora's Mask", saga: "The Legend of Zelda", anio: 2000, plataforma: "Nintendo 64", genero: "Aventura", orden: 3, descripcion: "Tres días para salvar Términa de la caída de la luna." },
  { titulo: "The Legend of Zelda: The Wind Waker", saga: "The Legend of Zelda", anio: 2002, plataforma: "GameCube", genero: "Aventura", orden: 4, descripcion: "Link navega un mar inmenso buscando a su hermana." },
  { titulo: "The Legend of Zelda: Twilight Princess", saga: "The Legend of Zelda", anio: 2006, plataforma: "GameCube / Wii", genero: "Aventura", orden: 5, descripcion: "Link se transforma en lobo para salvar Hyrule del crepúsculo." },
  { titulo: "The Legend of Zelda: Breath of the Wild", saga: "The Legend of Zelda", anio: 2017, plataforma: "Nintendo Switch", genero: "Aventura / Mundo abierto", orden: 6, descripcion: "Aventura de mundo abierto enfocada en la exploración, acertijos y libertad de movimiento." },
  { titulo: "The Legend of Zelda: Tears of the Kingdom", saga: "The Legend of Zelda", anio: 2023, plataforma: "Nintendo Switch", genero: "Aventura / Mundo abierto", orden: 7, descripcion: "Link explora el cielo y las profundidades de Hyrule." },

  // ---------- Assassin's Creed (por época de la historia) ----------
  { titulo: "Assassin's Creed Odyssey", saga: "Assassin's Creed", anio: 2018, plataforma: "PS4 / Xbox One / PC", genero: "Acción / RPG", orden: 1, descripcion: "Un mercenario espartano en la antigua Grecia." },
  { titulo: "Assassin's Creed Origins", saga: "Assassin's Creed", anio: 2017, plataforma: "PS4 / Xbox One / PC", genero: "Acción / RPG", orden: 2, descripcion: "Bayek y el nacimiento de la hermandad en Egipto." },
  { titulo: "Assassin's Creed Valhalla", saga: "Assassin's Creed", anio: 2020, plataforma: "PS4 / PS5 / Xbox / PC", genero: "Acción / RPG", orden: 3, descripcion: "Eivor lidera a su clan vikingo en Inglaterra." },
  { titulo: "Assassin's Creed", saga: "Assassin's Creed", anio: 2007, plataforma: "PS3 / Xbox 360", genero: "Acción / Sigilo", orden: 4, descripcion: "Altaïr caza templarios durante las cruzadas." },
  { titulo: "Assassin's Creed II", saga: "Assassin's Creed", anio: 2009, plataforma: "PS3 / Xbox 360", genero: "Acción / Sigilo", orden: 5, descripcion: "Ezio Auditore busca venganza en la Italia del Renacimiento." },
  { titulo: "Assassin's Creed IV: Black Flag", saga: "Assassin's Creed", anio: 2013, plataforma: "PS3 / PS4 / Xbox / PC", genero: "Acción / Aventura", orden: 6, descripcion: "Edward Kenway, pirata y asesino en el Caribe." },
  { titulo: "Assassin's Creed III", saga: "Assassin's Creed", anio: 2012, plataforma: "PS3 / Xbox 360", genero: "Acción / Sigilo", orden: 7, descripcion: "Connor lucha en la independencia de Estados Unidos." },
  { titulo: "Assassin's Creed Syndicate", saga: "Assassin's Creed", anio: 2015, plataforma: "PS4 / Xbox One / PC", genero: "Acción / Sigilo", orden: 8, descripcion: "Los gemelos Frye liberan el Londres victoriano." },

  // ---------- The Witcher ----------
  { titulo: "The Witcher", saga: "The Witcher", anio: 2007, plataforma: "PC", genero: "RPG", orden: 1, descripcion: "Geralt de Rivia recupera su memoria cazando monstruos." },
  { titulo: "The Witcher 2: Assassins of Kings", saga: "The Witcher", anio: 2011, plataforma: "PC / Xbox 360", genero: "RPG", orden: 2, descripcion: "Geralt es acusado de matar a un rey y busca al verdadero asesino." },
  { titulo: "The Witcher 3: Wild Hunt", saga: "The Witcher", anio: 2015, plataforma: "PS4 / Xbox One / PC / Switch", genero: "RPG / Mundo abierto", orden: 3, descripcion: "Geralt busca a Ciri antes de que la Cacería Salvaje la encuentre." },

  // ---------- Red Dead Redemption ----------
  { titulo: "Red Dead Redemption 2", saga: "Red Dead Redemption", anio: 2018, plataforma: "PS4 / Xbox One / PC", genero: "Acción / Mundo abierto", orden: 1, descripcion: "Aventura de acción y narrativa ambientada en el viejo oeste con un mundo muy detallado." },
  { titulo: "Red Dead Redemption", saga: "Red Dead Redemption", anio: 2010, plataforma: "PS3 / Xbox 360", genero: "Acción / Mundo abierto", orden: 2, descripcion: "John Marston caza a su antigua banda para proteger a su familia." },

  // ---------- Hollow Knight ----------
  { titulo: "Hollow Knight", saga: "Hollow Knight", anio: 2017, plataforma: "PC / Switch / PS4 / Xbox One", genero: "Metroidvania", orden: 1, descripcion: "Juego de acción y plataformas en 2D con exploración interconectada y ambientación oscura." },
  { titulo: "Hollow Knight: Silksong", saga: "Hollow Knight", anio: 2025, plataforma: "PC / Switch / PS5 / Xbox", genero: "Metroidvania", orden: 2, descripcion: "Hornet explora el reino de Telalejana, atrapada y sin sus armas." },

  // ---------- Minecraft ----------
  { titulo: "Minecraft", saga: "Minecraft", anio: 2011, plataforma: "PC / Consolas / Móvil", genero: "Construcción / Supervivencia", orden: 1, descripcion: "Juego de construcción, supervivencia y aventura en mundos formados por bloques." },
];

const buscador = document.getElementById("buscador");
const filtroSaga = document.getElementById("filtro-saga");
const selectorOrden = document.getElementById("orden");
const resultados = document.getElementById("resultados");
const conteo = document.getElementById("conteo");

// Llena el filtro de sagas automáticamente desde los datos.
[...new Set(JUEGOS.map((juego) => juego.saga))]
  .sort((a, b) => a.localeCompare(b))
  .forEach((saga) => {
    const opcion = document.createElement("option");
    opcion.value = saga;
    opcion.textContent = saga;
    filtroSaga.appendChild(opcion);
  });

// Quita acentos y pasa a minúsculas, para que "ragnarok"
// encuentre "Ragnarök" y "accion" encuentre "Acción".
function normalizar(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function mostrar() {
  const texto = normalizar(buscador.value.trim());
  const sagaElegida = filtroSaga.value;

  const lista = JUEGOS.filter((juego) => {
    const coincideTexto =
      !texto ||
      normalizar(
        juego.titulo + " " + juego.saga + " " + juego.genero + " " + juego.plataforma
      ).includes(texto);
    const coincideSaga = !sagaElegida || juego.saga === sagaElegida;
    return coincideTexto && coincideSaga;
  });

  if (selectorOrden.value === "historia") {
    lista.sort(
      (a, b) => a.saga.localeCompare(b.saga) || a.orden - b.orden
    );
  } else if (selectorOrden.value === "lanzamiento") {
    lista.sort((a, b) => a.anio - b.anio || a.titulo.localeCompare(b.titulo));
  } else {
    lista.sort((a, b) => a.titulo.localeCompare(b.titulo));
  }

  conteo.textContent =
    lista.length + (lista.length === 1 ? " juego encontrado" : " juegos encontrados");

  if (lista.length === 0) {
    resultados.innerHTML =
      '<p class="vacio">No se encontró ningún juego. Prueba con otro nombre, saga o género.</p>';
    return;
  }

  resultados.innerHTML = lista
    .map(
      (juego) => `
      <section class="tarjeta">
        <p class="saga">${juego.saga}</p>
        <h2>${juego.titulo}</h2>
        <p class="meta">${juego.anio} · ${juego.plataforma} · ${juego.genero}</p>
        <p class="descripcion">${juego.descripcion}</p>
        <p class="orden">▶ Orden en la historia: #${juego.orden}</p>
      </section>`
    )
    .join("");
}

buscador.addEventListener("input", mostrar);
filtroSaga.addEventListener("change", mostrar);
selectorOrden.addEventListener("change", mostrar);

mostrar();
