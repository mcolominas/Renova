import logo from "../../../assets/images/logo.svg";
import heroImage from "../../../assets/images/salon-principal.jpg";
import teamImage from "../../../assets/images/equipo-louma.jpg";
import detailImage from "../../../assets/images/detalle-obra.jpg";
import integralImage from "../../../assets/images/servicio-reforma-integral.jpg";
import kitchenImage from "../../../assets/images/servicio-cocinas.jpg";
import bathroomImage from "../../../assets/images/servicio-banos.jpg";
import partialImage from "../../../assets/images/servicio-reformas-parciales.jpg";
import kitchenProject from "../../../assets/images/projects/cocina-isla-1600x1200.webp";
import bathroomProject from "../../../assets/images/projects/bano-microcemento-1600x1200.webp";
import homeProject from "../../../assets/images/projects/piso-familiar-1600x1200.webp";

export const ids = {
  home: "inicio",
  about: "sobre-nosotros",
  services: "servicios",
  projects: "proyectos",
  contact: "contacto",
};

export const home = {
  logo,
  logoAlt: "Renova - Reforma integral",
  address: "Calle falsa, 1, 08950 Esplugues de Llobregat, Barcelona",
  trustLabel: "Nuestra experiencia",
  hero: {
    eyebrow: "Esplugues de Llobregat · Barcelona",
    title: "Transformamos *espacios,*\ncreamos hogares.",
    image: heroImage,
    imageAlt: "Salón reformado",
    rating: "4,9",
    ratingLabel: "Valoración en Google",
  },
  trust: [
    { value: "+20 años", label: "de experiencia en reformas" },
    { value: "+350", label: "proyectos realizados" },
    { value: "Gratis", label: "presupuesto sin compromiso" },
    { value: null, label: "garantía de calidad", icon: "shield" },
  ],
  services: {
    eyebrow: "Qué hacemos",
    title: "Un espacio para *cada* manera de vivir.",
    intro:
      "Elige el servicio que necesitas. Te acompañamos desde el diseño hasta la ejecución para que disfrutes del resultado.",
    moreText: "¿Tienes otro tipo de proyecto?",
    moreAction: "Consúltanos",
    labels: {
      featured: "Servicio destacado",
    },
    actions: {
      discover: "Descubrir servicio",
    },
    items: [
      {
        id: "reformas-integrales",
        title: "Reformas integrales",
        text: "Renueva tu vivienda por completo y consigue un hogar adaptado a tus necesidades. Coordinamos todos los trabajos para transformar cada espacio de principio a fin.",
        image: integralImage,
      },
      {
        id: "interiorismo",
        title: "Interiorismo",
        text: "Creamos espacios con personalidad propia. Diseñamos la distribución, los materiales y la iluminación para que cada estancia refleje tu estilo y se adapte a tu día a día.",
        image: heroImage,
      },
      {
        id: "reformas-cocinas",
        title: "Reformas de cocinas",
        text: "Transformamos tu cocina en un espacio funcional, cómodo y atractivo. Diseñamos soluciones que aprovechan cada rincón y se adaptan a tu estilo de vida.",
        image: kitchenImage,
      },
      {
        id: "reformas-banos",
        title: "Reformas de baños",
        text: "Renovamos tu baño para conseguir un espacio más moderno, práctico y confortable, cuidando cada detalle y los acabados.",
        image: bathroomImage,
      },
      {
        id: "reformas-parciales",
        title: "Reformas parciales",
        text: "¿Solo necesitas renovar una parte de tu vivienda? Te ayudamos a mejorar los espacios que necesitan un cambio, coordinando los trabajos necesarios.",
        image: partialImage,
      },
    ],
  },
  projects: {
    eyebrow: "Proyectos recientes",
    title: "Espacios que\n*cobran vida.*",
    intro:
      "Cada proyecto es una respuesta única a las necesidades de nuestros clientes, fusionando estética y funcionalidad.",
    viewAllAction: "Ver todos los proyectos",
    viewAction: "Ver proyecto",
    items: [
      {
        title: "Baño de microcemento",
        type: "Reforma de baño",
        location: "Sant Just Desvern",
        description:
          "Ducha a ras de suelo, microcemento y terrazo con grifería en latón para un baño sereno.",
        image: bathroomProject,
      },
      {
        title: "Cocina con isla",
        type: "Reforma de cocina",
        location: "Cornellà de Llobregat",
        description:
          "Cocina abierta al salón con isla central, nogal y laca blanca para una vida más cómoda.",
        image: kitchenProject,
      },
      {
        title: "Piso familiar luminoso",
        type: "Reforma integral",
        location: "Esplugues de Llobregat",
        description:
          "Redistribución completa, nueva cocina abierta y acabados cálidos para una vivienda de 110 m².",
        image: homeProject,
      },
    ],
  },
  benefits: {
    eyebrow: "Por qué confiar en nosotros",
    title: "Tu reforma, *en buenas manos.*",
    items: [
      {
        icon: "award",
        title: "Experiencia",
        text: "Más de 20 años transformando viviendas y realizando proyectos de reforma.",
      },
      {
        icon: "handshake",
        title: "Trato familiar",
        text: "Atención cercana, comunicación directa y trato personalizado durante todo el proyecto.",
      },
      {
        icon: "helmet",
        title: "Profesionales especializados",
        text: "Especialistas en cada oficio para cuidar la calidad de los trabajos.",
      },
      {
        icon: "clipboard",
        title: "Supervisión constante",
        text: "Seguimiento de cada fase para controlar los trabajos y los acabados.",
      },
      {
        icon: "calendar",
        title: "Planificación",
        text: "Organización de los trabajos y seguimiento del calendario de ejecución.",
      },
      {
        icon: "invoice",
        title: "Presupuestos personalizados",
        text: "Estudiamos cada proyecto para ofrecer una propuesta adaptada a cada cliente.",
      },
    ],
    promises: [
      "Sin sorpresas en el presupuesto",
      "Un único interlocutor",
      "Garantía en todos los trabajos",
      "Compromiso con los plazos",
    ],
  },
  about: {
    eyebrow: "Sobre nosotros",
    title: "Detrás de cada reforma, *una familia* que cuida la tuya.",
    paragraphs: [
      "Renova nació de la pasión por crear hogares donde la gente quiera vivir. Más de veinte años después, seguimos trabajando igual: escuchando, proponiendo y cuidando cada detalle como si fuera nuestra propia casa.",
      "Un equipo cercano de profesionales, una forma de trabajar transparente y un compromiso firme con cada cliente.",
    ],
    points: [
      "Diseño y obra bajo un mismo equipo",
      "Comunicación directa, sin intermediarios",
      "Compromiso con plazos y acabados",
    ],
    teamImage,
    detailImage,
    teamImageAlt: "Equipo Renova",
    detailImageAlt: "Detalle de obra",
    years: "años",
    learnMoreAction: "Conoce más sobre nosotros",
  },
  process: {
    eyebrow: "Cómo trabajamos",
    title: "Cinco pasos, *cero sorpresas.*",
    callout: "¿Empezamos a dar forma a tu proyecto?",
    steps: [
      {
        icon: "comments",
        title: "Primera visita",
        text: "Escuchamos tus ideas, conocemos tus necesidades y resolvemos tus primeras dudas.",
      },
      {
        icon: "invoice-dollar",
        title: "Presupuesto",
        text: "Estudiamos el proyecto y preparamos una propuesta adaptada a tus necesidades.",
      },
      {
        icon: "calendar-check",
        title: "Planificación",
        text: "Definimos los trabajos, la fecha prevista de inicio y un calendario orientativo.",
      },
      {
        icon: "hammer",
        title: "Ejecución",
        text: "Coordinamos a los profesionales y supervisamos los trabajos para cuidar cada detalle.",
      },
      {
        icon: "circle-check",
        title: "Finalización",
        text: "Comprobamos el resultado y te acompañamos hasta la finalización del proyecto.",
      },
    ],
  },
  reviews: {
    eyebrow: "Opiniones de nuestros clientes",
    title: "Lo que dicen quienes ya *viven su reforma.*",
    ratingLabel: "Valoración en Google",
    starsLabel: "{count} de 5 estrellas",
    showLess: "Ver menos",
    showMore: "Ver más",
    viewAll: "Ver todas las opiniones en Google",
    items: [
      {
        author: "Marta G.",
        kind: "Reforma integral",
        stars: 5,
        quote:
          "Reformaron nuestro piso entero y cumplieron el calendario. Siempre nos sentimos informados y el resultado superó lo que imaginábamos. Desde la primera visita nos explicaron cada paso, nos propusieron mejoras que no habíamos pensado y coordinaron a todos los oficios sin que tuviéramos que preocuparnos de nada.",
      },
      {
        author: "Jordi M.",
        kind: "Reforma de cocina",
        stars: 5,
        quote:
          "La cocina ha quedado preciosa y muy práctica. Se nota el cuidado en los acabados y el trato es muy cercano. Nos ayudaron a elegir materiales y a aprovechar cada rincón, y el equipo dejó la casa limpia cada día al terminar.",
      },
      {
        author: "Laura P.",
        kind: "Reforma de baño",
        stars: 5,
        quote:
          "Presupuesto claro, sin sorpresas y un baño de revista. Los recomendaría a cualquiera sin dudarlo.",
      },
      {
        author: "Carlos R.",
        kind: "Reforma parcial",
        stars: 5,
        quote:
          "Solo necesitábamos renovar el dormitorio y el recibidor y lo hicieron en tiempo récord. Muy profesionales, puntuales y con un trato excelente. Repetiremos para la siguiente reforma.",
      },
    ],
  },
  area: {
    eyebrow: "Dónde trabajamos",
    title: "Reformas en Esplugues de Llobregat *y alrededores.*",
    text: "Realizamos reformas en Esplugues y en los municipios cercanos del área metropolitana de Barcelona.",
    contactAction: "Consulta si trabajamos en tu localidad",
    mapTitle: "Ubicación de Renova en Google Maps",
    places: [
      "Esplugues de Llobregat",
      "Barcelona",
      "Cornellà de Llobregat",
      "L'Hospitalet de Llobregat",
      "Sant Boi de Llobregat",
      "Sant Just Desvern",
      "Sant Joan Despí",
      "+ otras localidades cercanas",
    ],
  },
  faq: {
    eyebrow: "Preguntas frecuentes",
    title: "Resolvemos *tus dudas.*",
    intro:
      "¿No encuentras lo que buscas? Escríbenos y te respondemos personalmente.",
    items: [
      {
        question: "¿El presupuesto inicial es gratuito y sin compromiso?",
        answer:
          "Sí. Visitamos tu vivienda, estudiamos el proyecto y te entregamos una propuesta sin ningún compromiso.",
      },
      {
        question: "¿Cuánto cuesta una reforma integral?",
        answer:
          "Depende de los metros, el estado y los acabados. Tras la primera visita te damos un presupuesto detallado y ajustado.",
      },
      {
        question: "¿Cuánto tiempo suele durar una reforma?",
        answer:
          "Una reforma parcial puede durar unas semanas y una integral varios meses. Siempre acordamos un calendario orientativo.",
      },
      {
        question: "¿Os encargáis de coordinar todos los profesionales?",
        answer:
          "Sí, coordinamos y supervisamos a todos los oficios para que tengas un único interlocutor.",
      },
      {
        question: "¿Tramitáis los permisos de obra?",
        answer:
          "Te asesoramos y gestionamos los permisos necesarios. Consúltanos tu caso.",
      },
      {
        question: "¿Ofrecéis garantía y opciones de financiación?",
        answer:
          "Todos los trabajos cuentan con garantía. Para financiación, contacta con nosotros y te informamos.",
      },
    ],
  },
  contact: {
    title: "¿Tienes un proyecto en mente? *Hablemos.*",
    text: "Cuéntanos qué proyecto tienes en mente y nos pondremos en contacto contigo para preparar una propuesta adaptada a tus necesidades.",
    scheduleTitle: "Horario de atención",
    scheduleDays: "Lunes a viernes",
    scheduleHours: "De 10:00 a 14:00 y de 17:00 a 20:00",
  },
  footer: {
    description:
      "Reformas de hogares con diseño, cercanía y más de 20 años de experiencia en Esplugues de Llobregat.",
    rights: "© 2025 Renova. Todos los derechos reservados.",
  },
};
