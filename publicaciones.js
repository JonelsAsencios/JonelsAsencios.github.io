/*
  =====================================================
  AQUÍ SE AGREGAN LAS ÁREAS Y LAS PUBLICACIONES
  =====================================================

  Para publicar algo nuevo, copia un bloque de PUBLICACIONES
  (desde la llave { hasta la llave } con su coma) y cambia:
    id:        nombre corto, sin espacios ni tildes (ej. "mi-nueva-guia")
    area:      el id del área (educacion, musica, produccion-musical,
               informatica-accesible, dispositivos-moviles, braille, programacion)
    titulo:    título de la publicación
    fecha:     año-mes-día (ej. "2026-11-05")
    resumen:   una o dos frases
    etiquetas: palabras clave para el buscador
    contenido: el texto, entre comillas invertidas ` `, usando
               <p> para párrafos, <h2> para subtítulos y <ul><li> para listas.
    youtube:   (opcional) código del video de YouTube, lo que va después de "v=" en el enlace.
               Ej.: para https://www.youtube.com/watch?v=abc123XYZ00 escribe "abc123XYZ00".
    tiktok:    (opcional) enlace completo del mismo video en TikTok.
    telegram:  (opcional) enlace de la publicación en tu canal de Telegram.
    medios:    (opcional) imágenes, audios y videos. Guarda los archivos en la
               carpeta "medios". Cada uno lleva:
                 tipo: "imagen", "audio" o "video"
                 archivo: ruta, por ejemplo "medios/mi-foto.jpg"
                 titulo: nombre corto
                 descripcion: OBLIGATORIA. Qué se ve o qué se escucha.
                 subtitulos: (solo video, opcional) archivo .vtt
*/

var AREAS = [
  {
    id: "educacion",
    nombre: "Educación",
    descripcion: "Materiales pedagógicos, sesiones de aprendizaje y estrategias para una enseñanza inclusiva."
  },
  {
    id: "musica",
    nombre: "Música",
    descripcion: "Instrumentos de cuerda, de percusión y de viento."
  },
  {
    id: "produccion-musical",
    nombre: "Producción musical accesible",
    descripcion: "Grabación, mezcla y producción con lectores de pantalla; software, VSTs y plugins accesibles."
  },
  {
    id: "informatica-accesible",
    nombre: "Informática accesible",
    descripcion: "Uso de la computadora con lectores de pantalla y herramientas de productividad."
  },
  {
    id: "dispositivos-moviles",
    nombre: "Dispositivos móviles",
    descripcion: "Manejo de celulares y tabletas con lectores de pantalla y aplicaciones útiles."
  },
  {
    id: "braille",
    nombre: "Sistema Braille",
    descripcion: "Sistema Braille, musicografía Braille y tecnología Braille."
  },
  {
    id: "programacion",
    nombre: "Programación",
    descripcion: "Introducción a la programación y desarrollo de herramientas y complementos accesibles."
  }
];

var PUBLICACIONES = [
  {
    id: "grabar-audio-interno-y-externo-ssl-2-plus",
    area: "produccion-musical",
    titulo: "Cómo grabar audio interno y externo por separado con la interfaz SSL 2 Plus",
    fecha: "2025-05-14",
    resumen: "Grabo el sonido de la computadora y mi voz o un instrumento en pistas separadas, usando el Loopback de la interfaz SSL 2 Plus.",
    etiquetas: ["SSL 2 Plus", "interfaz de audio", "loopback", "grabación", "Reaper", "DAW", "lector de pantalla"],
    contenido: `
      <p>En este video te muestro cómo grabar, al mismo tiempo y en pistas separadas, el audio interno de la computadora y el audio externo (tu voz o un instrumento) con la interfaz SSL 2 Plus.</p>
      <h2>Pasos</h2>
      <ul>
        <li>Pon la interfaz SSL como dispositivo predeterminado y activa el Loopback.</li>
        <li>Crea las pistas y desactiva el monitoreo en todas.</li>
        <li>En la pista del audio interno, asigna la entrada Loopback izquierda y derecha.</li>
        <li>En la pista de la voz o del instrumento, asigna la entrada 1 o la 2.</li>
        <li>Antes de grabar, desactiva el envío al máster de la pista de voz.</li>
        <li>Graba. Para escuchar lo grabado, activa el envío al máster.</li>
        <li>Para seguir grabando, vuelve a desactivar el envío al máster de la pista de voz.</li>
      </ul>
      <p>El video está pensado sobre todo para personas con discapacidad visual, por eso explico cada acción con palabras.</p>
    `,
    youtube: "xgLgFYpmfHY"
  },
  {
    id: "presentacion-melodyne-5-4",
    area: "produccion-musical",
    titulo: "Presentación de Melodyne 5.4 y un archivo de configuración que mejora la accesibilidad",
    fecha: "2025-05-14",
    resumen: "Las novedades de Melodyne 5.4, con mejor detección de notas, y una configuración con herramientas y atajos para usarlo con lector de pantalla.",
    etiquetas: ["Melodyne", "afinación", "edición de voces", "atajos de teclado", "accesibilidad", "lector de pantalla"],
    contenido: `
      <p>Te presento Melodyne 5.4, una actualización que mejora la detección de las notas.</p>
      <h2>Archivo de configuración accesible</h2>
      <p>También muestro un archivo de configuración que agrega herramientas útiles para trabajar con lector de pantalla:</p>
      <ul>
        <li>Separación de notas.</li>
        <li>Separación de trinos.</li>
        <li>Balance de sibilancia.</li>
        <li>Atajos de teclado para restablecer los parámetros de las herramientas.</li>
      </ul>
      <p>Los atajos los asigné con la función de atajos de teclado que trae el propio Melodyne. El script para nivelar notas funciona solo en español; las demás herramientas funcionan en cualquier idioma.</p>
    `,
    youtube: "1KVWJG9ANZs"
  },
  {
    id: "gain-staging-automatico-reaper",
    area: "produccion-musical",
    titulo: "Gain staging de forma automática con Reaper",
    fecha: "2023-04-15",
    resumen: "Cómo dejar una buena estructura de ganancia inicial en Reaper con el plugin JS: Automatic Gain Stager.",
    etiquetas: ["Reaper", "gain staging", "ganancia", "mezcla", "JS Automatic Gain Stager", "lector de pantalla"],
    contenido: `
      <p>En este video te enseño a hacer el gain staging de forma automática en Reaper con el plugin JS: Automatic Gain Stager.</p>
      <h2>¿Qué es el gain staging?</h2>
      <p>Es el manejo de los niveles de sonido en cada paso de la cadena de audio. Así, los plugins que insertas (ecualizadores, compresores y otros) reciben la cantidad de señal adecuada, y evitas ruido y distorsión.</p>
      <p>Uso un lector de pantalla con muchos comandos de teclado, así que puedes seguir el proceso sin ver la pantalla.</p>
    `,
    youtube: "g7LStniGtbU"
  },
  {
    id: "instrumentos-virtuales-presentaciones-en-vivo",
    area: "produccion-musical",
    titulo: "Configuración de instrumentos virtuales para presentaciones en vivo",
    fecha: "2023-02-27",
    resumen: "Cómo preparo en Reaper mis instrumentos virtuales para tocar en vivo: grupos, atajos de teclado y cambio rápido de sonidos.",
    etiquetas: ["instrumentos virtuales", "en vivo", "Reaper", "MIDI", "teclado", "controlador MIDI"],
    contenido: `
      <p>Te muestro cómo configuro mis instrumentos virtuales en Reaper para mis presentaciones en vivo.</p>
      <h2>Lo que verás</h2>
      <ul>
        <li>Selección de los instrumentos.</li>
        <li>Configuración inicial.</li>
        <li>Agrupación de instrumentos.</li>
        <li>Asignación de atajos de teclado.</li>
        <li>Demostración con dos grupos.</li>
      </ul>
      <p>Uso los plugins JS: MIDI Note Filter y JS: MIDI Transpose Notes, que vienen con Reaper. Puedes adaptar la división, el ruteo y los atajos a tu gusto, e incluso cambiar de grupo con los pads de un controlador MIDI en lugar del teclado.</p>
    `,
    youtube: "-wu8Q_RKwg4"
  },
  {
    id: "review-melodyne-5-3",
    area: "produccion-musical",
    titulo: "Review de Melodyne 5.3 y un archivo de configuración que mejora la accesibilidad",
    fecha: "2023-01-22",
    resumen: "Melodyne 5.3 permite escuchar en tiempo real las notas que editas. Además, una configuración con herramientas y atajos accesibles.",
    etiquetas: ["Melodyne", "afinación", "edición de voces", "atajos de teclado", "accesibilidad", "lector de pantalla"],
    contenido: `
      <p>Presento la actualización de Melodyne 5 a la versión 5.3, que permite escuchar en tiempo real las notas que estás editando.</p>
      <h2>Archivo de configuración accesible</h2>
      <p>Comparto también una configuración que agrega herramientas para separar notas, separar trinos, balancear la sibilancia y atajos de teclado para restablecer los parámetros de las herramientas. Los asigné con la función de atajos de teclado del propio Melodyne.</p>
      <p>El script para nivelar notas funciona solo en español.</p>
    `,
    youtube: "2TeB5J9TRuk"
  },
  {
    id: "tutorial-make-sfx-programas-portables",
    area: "informatica-accesible",
    titulo: "Tutorial de Make SFX: crea programas portables en un solo archivo",
    fecha: "2022-06-28",
    resumen: "Cómo convertir programas en portables, juntar un portable de muchos archivos en uno solo y compilar un script de AutoHotKey en un ejecutable.",
    etiquetas: ["Make SFX", "programas portables", "NVDA", "AutoHotKey", "ejecutable", "Windows", "lector de pantalla"],
    contenido: `
      <p>En este tutorial aprenderás a:</p>
      <ul>
        <li>Convertir programas instalados en versiones portables.</li>
        <li>Convertir un programa portable de muchos archivos en un solo archivo.</li>
        <li>Comprimir un script de AutoHotKey en un solo ejecutable.</li>
      </ul>
      <p>Para el ejemplo uso el lector de pantalla NVDA.</p>
      <h2>Consejos</h2>
      <ul>
        <li>Empieza desde una versión portable con muchos archivos, para guardar antes tu configuración personalizada.</li>
        <li>Cambia el nombre del archivo final para que el antivirus no lo bloquee por error.</li>
        <li>Los cambios que hagas mientras el programa está abierto se pierden al cerrarlo: siempre vuelve a su configuración original.</li>
      </ul>
    `,
    youtube: "-M8rMhdVRiQ"
  },
  {
    id: "nuevo-video-alinear-voces-reaper",
    area: "produccion-musical",
    titulo: "Nuevo video para alinear voces con Reaper de forma accesible",
    fecha: "2022-06-09",
    resumen: "Cómo volver a la versión gratuita y accesible del script Align Takes, disponible en ReaPack.",
    etiquetas: ["Reaper", "alinear voces", "Align Takes", "ReaPack", "script", "coros", "lector de pantalla"],
    contenido: `
      <p>Este video continúa el tutorial anterior sobre alinear voces. Te muestro cómo volver a la versión gratuita y accesible del script Align Takes, que puedes instalar desde ReaPack.</p>
      <p>Con este script puedes sincronizar varias grabaciones de voz en Reaper usando tu lector de pantalla.</p>
    `,
    youtube: "vwtejXVNfG4"
  },
  {
    id: "review-bundle-avox-4-antares",
    area: "produccion-musical",
    titulo: "Review del bundle AVOX 4 de Antares",
    fecha: "2022-06-09",
    resumen: "Repaso los once plugins de voz del bundle AVOX 4 de Antares y cómo usarlos con lector de pantalla.",
    etiquetas: ["Antares", "AVOX 4", "plugins", "voces", "VST", "Harmony Engine", "lector de pantalla"],
    contenido: `
      <p>En este video reviso el bundle AVOX 4 de Antares, un conjunto de plugins para procesar voces.</p>
      <h2>Plugins que incluye</h2>
      <ul>
        <li>Articulator</li>
        <li>Aspire</li>
        <li>Choir</li>
        <li>Duo</li>
        <li>Mutator</li>
        <li>Punch</li>
        <li>Sybil</li>
        <li>Throat</li>
        <li>Warm</li>
        <li>Harmony Engine</li>
        <li>Mic Mod</li>
      </ul>
    `,
    youtube: "6R2A65Ecihk"
  },
  {
    id: "review-melodyne-5",
    area: "produccion-musical",
    titulo: "Review de Melodyne 5",
    fecha: "2022-04-04",
    resumen: "Conoce Melodyne 5, el programa para editar la afinación y el tiempo de las voces, explicado para personas con discapacidad visual.",
    etiquetas: ["Melodyne", "afinación", "edición de voces", "plugins", "lector de pantalla"],
    contenido: `
      <p>Te presento Melodyne 5, un programa para corregir la afinación y el tiempo de voces e instrumentos.</p>
      <p>El video está pensado sobre todo para personas con discapacidad visual, por eso explico con palabras lo que ocurre en la pantalla.</p>
    `,
    youtube: "pqeCsRA8JI4"
  },
  {
    id: "guitarra-como-controlador-midi",
    area: "produccion-musical",
    titulo: "Usando nuestra guitarra como controlador MIDI con el plugin MIDI Guitar",
    fecha: "2022-02-04",
    resumen: "Cómo convertir tu guitarra en un controlador MIDI con el plugin MIDI Guitar dentro de tu DAW.",
    etiquetas: ["guitarra", "MIDI", "MIDI Guitar", "controlador MIDI", "DAW", "plugins", "lector de pantalla"],
    contenido: `
      <p>Con el plugin MIDI Guitar puedes usar tu guitarra como un controlador MIDI y tocar instrumentos virtuales desde tu DAW.</p>
      <p>En el video te muestro cómo hacerlo paso a paso, explicado para personas con discapacidad visual.</p>
    `,
    youtube: "kObxDWOmgU8"
  },
  {
    id: "review-maag-audio-eq4",
    area: "produccion-musical",
    titulo: "Review del Mäag Audio EQ4 | Plugin Alliance",
    fecha: "2021-12-30",
    resumen: "Reviso el ecualizador Mäag Audio EQ4 de Plugin Alliance y cómo usarlo con lector de pantalla.",
    etiquetas: ["Mäag EQ4", "Plugin Alliance", "ecualizador", "mezcla", "plugins", "lector de pantalla"],
    contenido: `
      <p>En este video reviso el ecualizador Mäag Audio EQ4 de Plugin Alliance: sus características y cómo manejarlo con lector de pantalla.</p>
    `,
    youtube: "QBXzIT5DEFQ"
  },
  {
    id: "music-rebalance-rx8",
    area: "produccion-musical",
    titulo: "Uso del Music Rebalance del plugin RX 8",
    fecha: "2021-11-09",
    resumen: "Cómo extraer la voz de una canción y separarla en pistas con el módulo Music Rebalance de iZotope RX 8.",
    etiquetas: ["iZotope", "RX 8", "Music Rebalance", "separar voces", "pistas", "lector de pantalla"],
    contenido: `
      <p>Te enseño a usar el módulo Music Rebalance de iZotope RX 8 para extraer la voz de una canción y separar los instrumentos en distintas pistas.</p>
      <p>También te digo cuánto tiempo aproximado toma el proceso.</p>
    `,
    youtube: "J6IeeCAuPtE"
  },
  {
    id: "celular-como-altavoz-de-referencia",
    area: "produccion-musical",
    titulo: "Usando nuestro celular como altavoz de referencia",
    fecha: "2021-10-18",
    resumen: "Escucha tus mezclas en el parlante del celular para saber cómo las oirá el público.",
    etiquetas: ["celular", "altavoz de referencia", "mezcla", "masterización", "edición"],
    contenido: `
      <p>Te muestro cómo usar tu celular como altavoz para escuchar el audio como lo escucharía el público.</p>
      <p>Es una buena referencia mientras editas, mezclas y masterizas.</p>
    `,
    youtube: "xptqttlddtM"
  },
  {
    id: "asistentes-izotope-script-accesible",
    area: "produccion-musical",
    titulo: "Usando los asistentes de iZotope con el script iZotope Assistant",
    fecha: "2021-10-11",
    resumen: "Cómo usar los asistentes de masterización, voz y mezcla de iZotope con un script que los hace accesibles.",
    etiquetas: ["iZotope", "Ozone", "Nectar", "Neutron", "asistente", "script", "lector de pantalla"],
    contenido: `
      <p>Los plugins de iZotope tienen asistentes que analizan tu audio y proponen un ajuste inicial.</p>
      <h2>Asistentes que verás</h2>
      <ul>
        <li>Master Assistant (masterización).</li>
        <li>Vocal Assistant (voces).</li>
        <li>Mix Assistant (mezcla).</li>
      </ul>
      <p>Con el script iZotope Assistant puedes usarlos con tu lector de pantalla.</p>
    `,
    youtube: "dRiYX6dUR6Y"
  },
  {
    id: "alinear-voces-reaper-accesible",
    area: "produccion-musical",
    titulo: "Alinear voces con Reaper de forma accesible",
    fecha: "2021-10-04",
    resumen: "Cómo sincronizar varias grabaciones de voz, por ejemplo las de un coro, en Reaper con lector de pantalla.",
    etiquetas: ["Reaper", "alinear voces", "coros", "sincronizar", "edición", "lector de pantalla"],
    contenido: `
      <p>Cuando grabas varias voces, por ejemplo un coro, cada una entra un poco antes o un poco después. En este video te enseño a alinearlas en Reaper de forma accesible.</p>
      <p>El video está pensado para personas con discapacidad visual.</p>
    `,
    youtube: "MxNIUKY4ObA"
  },
  {
    id: "conociendo-las-caracteristicas-de-mi-equipo",
    area: "informatica-accesible",
    titulo: "Conociendo las características de mi equipo",
    fecha: "2021-09-30",
    resumen: "Cómo conocer las características básicas de tu computadora antes de empezar a trabajar con ella.",
    etiquetas: ["computadora", "características", "Windows", "lector de pantalla", "informática"],
    contenido: `
      <p>Antes de trabajar con una computadora conviene conocer sus características básicas.</p>
      <p>En este video te muestro cómo revisarlas con lector de pantalla.</p>
    `,
    youtube: "EqwZVYcwNOM"
  }
];
