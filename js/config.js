/**
 * ============================================================
 *  CONFIGURACIÓN PRINCIPAL - MIS XV AÑOS
 *  JOCELYN YARITZI VALDEZ VALDEZ · 16 DE ENERO 2027
 *  Edita aquí fácilmente horarios, itinerario, canción,
 *  WhatsApp, galería o ubicaciones.
 * ============================================================
 */

const EVENT_CONFIG = {
  // Nombre de la quinceañera e iniciales
  celebrantFullName: "Jocelyn Yaritzi Valdez Valdez",
  celebrantShortName: "Jocelyn Yaritzi",
  initials: { first: "J", second: "Y" },

  // Fecha y hora del evento (formato ISO con zona horaria de México CST -06:00)
  eventDateISO: "2027-01-16T13:00:00-06:00",
  eventEndDateISO: "2027-01-17T01:00:00-06:00",

  // Música de fondo
  // 👉 Para poner "Por Favor No Crezcas Más":
  //    1. Copia tu archivo .mp3 (ej. no-crezcas-mas.mp3) en la carpeta: assets/audio/
  //    2. Actualiza `title`, `artist` y cambia `src` a: "assets/audio/no-crezcas-mas.mp3"
  music: {
    title: "Melodía de Mis XV Años",
    artist: "Vals Instrumental",
    src: "assets/audio/vals-xv-generico.mp3",
    startTime: 0,
    volume: 0.65,
  },

  // Confirmación por WhatsApp (código de país + 10 dígitos sin espacios, ej. "527861078714")
  // Si se deja vacío "", WhatsApp abrirá el selector de contacto con el mensaje prellenado.
  whatsapp: {
    phone: "5213871233729",
    buildMessage: (name, guests) => {
      const nombreInvitado = name && name.trim() ? name.trim() : "Invitado(s)";
      const personas = guests || "1 persona";
      return `¡Hola! Confirmo con mucho gusto mi asistencia a los XV Años de Jocelyn Yaritzi el sábado 16 de enero de 2027.\n\n\u{1F464} Nombre: ${nombreInvitado}\n\u{1F465} Asistencia: ${personas}\n\n¡Ahí nos vemos para celebrar! \u{2728}\u{1F451}`;
    },
    defaultMessage:
      "¡Hola! Confirmo con mucho gusto mi asistencia a los XV Años de Jocelyn Yaritzi el sábado 16 de enero de 2027.",
  },

  // Ubicaciones
  locations: {
    ceremony: {
      name: "Iglesia Santiago Apóstol",
      time: "1:00 PM",
      mapUrl:
        "https://www.google.com/maps/place/Parroquia+de+Santiago+Ap%C3%B3stol/@19.5711733,-100.4679859,16z/data=!4m6!3m5!1s0x85d2b73f35c372cb:0x6f90b83a5115542d!8m2!3d19.5673059!4d-100.463576!16s%2Fg%2F12nqgncyn?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D",
    },
    reception: {
      name: "Salón Monteluna",
      address: "Santa Ana",
      time: "Al término de la misa",
      mapUrl:
        "https://www.google.com/maps/place/Sal%C3%B3n+Monteluna/@19.5829599,-100.4742515,16z/data=!4m6!3m5!1s0x85d2b70046891c31:0x17d4cef3e6a71dff!8m2!3d19.5815883!4d-100.4693303!16s%2Fg%2F11zh61pz2y?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D",
    },
  },

  // ==========================================================
  // ITINERARIO (100% EDITABLE EN CÓDIGO)
  // Íconos disponibles:
  // "church", "crown", "camera", "dinner", "music", "sparkles"
  // ==========================================================
  itinerary: [
    {
      time: "1:00 PM",
      title: "MISA DE ACCIÓN DE GRACIAS",
      subtitle: "Iglesia Santiago Apóstol",
      icon: "church",
    },
    {
      time: "AL TÉRMINO",
      title: "RECEPCIÓN",
      subtitle: "Salón Monteluna · Santa Ana",
      icon: "crown",
    },
    {
      time: "TARDE",
      title: "COMIDA Y BRINDIS",
      subtitle: "Compartiendo en familia",
      icon: "dinner",
    },
    {
      time: "GRAN MOMENTO",
      title: "VALS DE XV AÑOS",
      subtitle: "Jocelyn Yaritzi",
      icon: "music",
    },
    {
      time: "NOCHE",
      title: "FIESTA Y BAILE",
      subtitle: "¡A celebrar hasta el amanecer!",
      icon: "sparkles",
    },
  ],

  // ==========================================================
  // GALERÍA DE FOTOS (OPCIONAL)
  // Agrega tus fotos en assets/img/ y enlázalas aquí:
  // { src: "assets/img/jocelyn-1.jpg", alt: "Jocelyn Yaritzi", span: "tall" }
  // ("tall" = retrato vertical en 2 columnas, "wide" = panorámica ancho completo)
  // ==========================================================
  gallery: [],

  // ==========================================================
  // FOTO FINAL DE CIERRE (VARIANTE BLANCO Y NEGRO)
  // Cambia blackAndWhite a false si deseas mostrarla a color.
  // ==========================================================
  closingPhoto: {
    blackAndWhite: true,
    src: "",
  },
};
