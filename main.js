/* ==========================================================================
   Victoria Montes — Portfolio Interactions, i18n, Mini-Labs & Modal
   ========================================================================== */

(function () {
  'use strict';
  const { initHeroShader, initSectionShader, initInteractiveDemo } = window.PortfolioShaders || {};

/* --------------------------------------------------------------------------
   Project Details Data (Bilingual ES / EN)
   -------------------------------------------------------------------------- */
const PROJECT_DETAILS = {
  conluc: {
    es: {
      title: 'ConLuc — Plataforma de Fútbol de Fantasía',
      subtitle: 'EXPERIENCIA PROFESIONAL · FRONTEND DEVELOPER',
      description:
        'Colaboración como desarrolladora Frontend en el equipo de producto de ConLuc, enfocado en una plataforma digital de fútbol de fantasía y entretenimiento deportivo interactivo (incluyendo dinámicas de Fantasy, predicciones y retos competitivos).',
      highlights: [
        'Desarrollo de interfaces responsivas y componentes reutilizables orientados a producto real en equipo.',
        'Implementación de vistas interactivas para gestión de plantillas, estadísticas, jornadas y experiencia de usuario.',
        'Trabajo colaborativo con estándares de ingeniería frontend, iteración continua y foco en rendimiento visual.'
      ],
      tags: ['Frontend Development', 'Fantasy Football', 'UI Components', 'Team Collaboration', 'Responsive Web'],
      github: null,
      demo: 'https://conluc.com'
    },
    en: {
      title: 'ConLuc — Fantasy Football Platform',
      subtitle: 'PROFESSIONAL EXPERIENCE · FRONTEND DEVELOPER',
      description:
        'Worked as a Frontend Developer on the ConLuc product team building a digital fantasy football and sports entertainment platform featuring interactive fantasy squad management, predictions, and competitive modes.',
      highlights: [
        'Built responsive interfaces and reusable UI components inside a production engineering team.',
        'Implemented interactive user flows for lineup management, matchday stats, and competitive game views.',
        'Collaborated across design and engineering iterations with focus on visual clarity and UI responsiveness.'
      ],
      tags: ['Frontend Development', 'Fantasy Football', 'UI Components', 'Team Collaboration', 'Responsive Web'],
      github: null,
      demo: 'https://conluc.com'
    }
  },
  ollie: {
    es: {
      title: 'Ollie',
      subtitle: 'PROYECTO DESTACADO · TYPESCRIPT FRONTEND',
      description:
        'Aplicación web moderna construida con TypeScript y arquitectura modular orientada a componentes. Diseñada con foco en claridad visual, fluidez de interacción, estados reactivos bien tipados y experiencia responsive en escritorio y móvil.',
      highlights: [
        'Arquitectura frontend tipada con TypeScript para interfaces mantenibles y escalables.',
        'Diseño limpio con jerarquía visual clara, micro-interacciones y adaptación multi-dispositivo.',
        'Separación de componentes reutilizables y flujo de navegación optimizado para el usuario.'
      ],
      tags: ['TypeScript', 'Frontend Architecture', 'UI Design', 'Responsive', 'Component System'],
      github: 'https://github.com/VictoriaBetancourt/ollie',
      demo: null
    },
    en: {
      title: 'Ollie',
      subtitle: 'FEATURED PROJECT · TYPESCRIPT FRONTEND',
      description:
        'Modern web application built with TypeScript and a modular component-driven architecture. Crafted around visual clarity, smooth interaction flows, strongly-typed UI state, and responsive layouts across desktop and mobile.',
      highlights: [
        'Strongly-typed TypeScript frontend architecture built for scalability and maintainability.',
        'Clean interface system with crisp visual hierarchy, micro-interactions, and responsive views.',
        'Reusable UI components and streamlined user journeys.'
      ],
      tags: ['TypeScript', 'Frontend Architecture', 'UI Design', 'Responsive', 'Component System'],
      github: 'https://github.com/VictoriaBetancourt/ollie',
      demo: null
    }
  },
  nailify: {
    es: {
      title: 'Nailify',
      subtitle: 'PROYECTO DESTACADO · WEB APP EN PRODUCCIÓN (VERCEL)',
      description:
        'Aplicación web enfocada en estética y experiencia de usuario para el mundo de nail art y manicure. Desplegada en producción en Vercel, combina una interfaz visual cuidada, navegación intuitiva y un diseño moderno adaptable a cualquier pantalla.',
      highlights: [
        'Despliegue continuo en producción mediante Vercel con carga rápida y diseño responsive.',
        'Dirección visual orientada a marca: paleta cuidada, tarjetas limpias y foco en conversión.',
        'Interfaz interactiva en JavaScript optimizada para exploración cómoda desde móvil y desktop.'
      ],
      tags: ['JavaScript', 'CSS3', 'UI/UX', 'Vercel', 'Responsive Web'],
      github: 'https://github.com/VictoriaBetancourt/Nailify',
      demo: 'https://nailify-psi.vercel.app'
    },
    en: {
      title: 'Nailify',
      subtitle: 'FEATURED PROJECT · LIVE WEB APP (VERCEL)',
      description:
        'Web application tailored to nail art and studio aesthetics. Deployed live on Vercel, it brings together refined visual styling, intuitive navigation, and a responsive layout built for seamless browsing on mobile and desktop.',
      highlights: [
        'Live production deployment on Vercel with fast loading and mobile-first responsiveness.',
        'Brand-focused visual direction with refined color accents, structured cards, and clear CTAs.',
        'Interactive JavaScript frontend crafted for smooth user exploration.'
      ],
      tags: ['JavaScript', 'CSS3', 'UI/UX', 'Vercel', 'Responsive Web'],
      github: 'https://github.com/VictoriaBetancourt/Nailify',
      demo: 'https://nailify-psi.vercel.app'
    }
  },
  grp: {
    es: {
      title: 'Sistema GRP Multi-Estado',
      subtitle: 'PLATAFORMA GUBERNAMENTAL · DASHBOARD & AUTH MULTI-ENTIDAD',
      description:
        'Sistema web de Gestión de Recursos Públicos (GRP) con arquitectura multi-estado. Integra autenticación y control de acceso por rol y entidad federativa mediante Supabase, junto con un panel ejecutivo interactivo para finanzas municipales y patrimonio cultural.',
      highlights: [
        'Autenticación con Supabase Auth y perfilado dinámico por Rol y Estado (aislamiento de datos por entidad y municipios).',
        'Dashboard interactivo con métricas de Balance Financiero (ingresos vs egresos) y registro de Bienes Culturales.',
        'Visualizaciones dinámicas con Plotly Express (gráfica de dona financiera y barras de patrimonio) y procesamiento con Pandas.'
      ],
      tags: ['Python', 'Streamlit', 'Supabase', 'Plotly', 'Pandas', 'Multi-Tenant UI'],
      github: 'https://github.com/AvilaCervantesAlan-202121530/grp-multiestado',
      demo: null
    },
    en: {
      title: 'Multi-State GRP System',
      subtitle: 'GOVERNMENT RESOURCE PLANNING · MULTI-TENANT DASHBOARD',
      description:
        'Multi-state Government Resource Planning (GRP) web platform featuring role- and state-scoped authentication via Supabase, paired with an interactive executive dashboard for municipal finances and cultural heritage tracking.',
      highlights: [
        'Supabase Auth with role-based access control and automatic entity/municipality data scoping.',
        'Executive KPI dashboard tracking financial balance (revenue vs expenses) and registered cultural assets.',
        'Interactive Plotly Express visualizations (donut & bar charts) backed by Pandas data aggregation.'
      ],
      tags: ['Python', 'Streamlit', 'Supabase', 'Plotly', 'Pandas', 'Multi-Tenant UI'],
      github: 'https://github.com/AvilaCervantesAlan-202121530/grp-multiestado',
      demo: null
    }
  },
  tamal: {
    es: {
      title: 'Imperio del Tamal',
      subtitle: 'SITIO WEB COMERCIAL · GITHUB PAGES',
      description:
        'Sitio web gastronómico interactivo con identidad visual cálida y presentación de catálogo en línea. Publicado en GitHub Pages, enfocado en maquetación clara, navegación ágil y experiencia atractiva para clientes.',
      highlights: [
        'Interfaz comercial responsiva publicada en GitHub Pages con JavaScript interactivo.',
        'Presentación estructurada de menú, identidad de marca y llamados a la acción claros.',
        'Diseño pensado para resaltar producto y facilitar el recorrido del usuario.'
      ],
      tags: ['JavaScript', 'HTML5', 'CSS3', 'GitHub Pages', 'Landing UI'],
      github: 'https://github.com/VictoriaBetancourt/imperio-del-tamal',
      demo: 'https://victoriabetancourt.github.io/imperio-del-tamal/'
    },
    en: {
      title: 'Imperio del Tamal',
      subtitle: 'COMMERCIAL WEB SITE · GITHUB PAGES',
      description:
        'Interactive culinary website featuring warm brand storytelling and an online menu showcase. Published on GitHub Pages with clean layout structure, agile navigation, and an inviting storefront UI.',
      highlights: [
        'Responsive storefront interface deployed on GitHub Pages with interactive JavaScript.',
        'Structured product menu layout with clear calls to action and cohesive branding.',
        'Crafted to highlight visual identity and streamline browsing.'
      ],
      tags: ['JavaScript', 'HTML5', 'CSS3', 'GitHub Pages', 'Landing UI'],
      github: 'https://github.com/VictoriaBetancourt/imperio-del-tamal',
      demo: 'https://victoriabetancourt.github.io/imperio-del-tamal/'
    }
  },
  tese: {
    es: {
      title: 'Estacionamiento TESE',
      subtitle: 'INTERFAZ WEB INSTITUCIONAL · GITHUB PAGES',
      description:
        'Portal e interfaz web desarrollada para la gestión y consulta del estacionamiento institucional (TESE). Prioriza legibilidad, acceso rápido a información clave y estructura semántica clara.',
      highlights: [
        'Maquetación semántica en HTML5 y CSS3 desplegada en GitHub Pages.',
        'Enfoque en usabilidad y arquitectura de información para usuarios institucionales.',
        'Interfaz clara y directa optimizada para consulta rápida.'
      ],
      tags: ['HTML5', 'CSS3', 'UI Architecture', 'GitHub Pages'],
      github: 'https://github.com/VictoriaBetancourt/estacionamiento-tese',
      demo: 'https://victoriabetancourt.github.io/estacionamiento-tese/'
    },
    en: {
      title: 'Estacionamiento TESE',
      subtitle: 'INSTITUTIONAL WEB INTERFACE · GITHUB PAGES',
      description:
        'Institutional web portal designed for campus parking management and quick lookup (TESE). Prioritizes clarity, fast access to key information, and semantic frontend structure.',
      highlights: [
        'Semantic HTML5 and CSS3 interface published on GitHub Pages.',
        'Usability-first information architecture tailored to institutional users.',
        'Clean layout built for fast visual scanning.'
      ],
      tags: ['HTML5', 'CSS3', 'UI Architecture', 'GitHub Pages'],
      github: 'https://github.com/VictoriaBetancourt/estacionamiento-tese',
      demo: 'https://victoriabetancourt.github.io/estacionamiento-tese/'
    }
  },
  analizador: {
    es: {
      title: 'Analizador Web App',
      subtitle: 'HERRAMIENTA FRONTEND INTERACTIVA',
      description:
        'Aplicación web orientada al análisis y procesamiento interactivo desde el navegador, conectable con arquitectura serverless. Presenta una interfaz limpia enfocada en entrada de datos y visualización clara de resultados.',
      highlights: [
        'Interfaz ligera enfocada en productividad y retroalimentación visual inmediata.',
        'Pensada para integrarse con flujo serverless (analizador-serverless).',
        'Código frontend limpio y directo con énfasis en experiencia de uso.'
      ],
      tags: ['HTML5', 'JavaScript', 'Serverless Ready', 'Web Tool'],
      github: 'https://github.com/VictoriaBetancourt/analizador-app',
      demo: null
    },
    en: {
      title: 'Analizador Web App',
      subtitle: 'INTERACTIVE FRONTEND TOOL',
      description:
        'Browser-based analyzer web application designed to pair with a serverless backend. Features a clean, distraction-free UI focused on fast input and clear result presentation.',
      highlights: [
        'Lightweight interface optimized for immediate visual feedback.',
        'Built to pair cleanly with a serverless workflow (analizador-serverless).',
        'Focused frontend structure prioritizing clarity and usability.'
      ],
      tags: ['HTML5', 'JavaScript', 'Serverless Ready', 'Web Tool'],
      github: 'https://github.com/VictoriaBetancourt/analizador-app',
      demo: null
    }
  },
  libreria: {
    es: {
      title: 'Proyecto Librería',
      subtitle: 'SISTEMA WEB DE CATÁLOGO Y GESTIÓN',
      description:
        'Proyecto integral de librería enfocado en la exploración organizada de títulos, estructura visual de catálogo y flujo claro de gestión de inventario.',
      highlights: [
        'Organización visual de catálogo con foco en jerarquía tipográfica y escaneabilidad.',
        'Estructura diseñada para escalar vistas de detalle, categorías y consulta.',
        'Repositorio completo versionado en GitHub.'
      ],
      tags: ['Web UI', 'Catalog Design', 'Git', 'Frontend'],
      github: 'https://github.com/VictoriaBetancourt/proyecto-libreria',
      demo: null
    },
    en: {
      title: 'Proyecto Librería',
      subtitle: 'CATALOG & BOOKSTORE WEB SYSTEM',
      description:
        'Comprehensive bookstore project focused on structured catalog browsing, clean visual hierarchy, and intuitive inventory navigation.',
      highlights: [
        'Catalog UI structured around typographic clarity and scannability.',
        'Built to support categories, item detail views, and structured exploration.',
        'Version-controlled full project repository on GitHub.'
      ],
      tags: ['Web UI', 'Catalog Design', 'Git', 'Frontend'],
      github: 'https://github.com/VictoriaBetancourt/proyecto-libreria',
      demo: null
    }
  },
  carrusel: {
    es: {
      title: 'Carrusel 3D de Mascotas',
      subtitle: 'COMPONENTE UI INTERACTIVO · CSS 3D + DOM',
      description:
        'Componente interactivo de carrusel tridimensional con CSS preserve-3d, cálculo dinámico de radio y ángulos, soporte de teclado y gestos swipe táctiles, auto-rotación, formulario CRUD y persistencia en localStorage.',
      highlights: [
        'Geometría 3D calculada dinámicamente según el número de tarjetas (rotateY + translateZ).',
        'Navegación accesible con botones, indicadores de posición, flechas del teclado y gestos táctiles.',
        'Alta, eliminación y restauración de mascotas con persistencia en localStorage y notificaciones toast.'
      ],
      tags: ['CSS 3D', 'Vanilla JS', 'localStorage', 'Touch Gestures', 'UI Micro-interactions'],
      github: 'https://github.com/VictoriaBetancourt',
      demo: null
    },
    en: {
      title: '3D Pet Carousel',
      subtitle: 'INTERACTIVE UI COMPONENT · CSS 3D + DOM',
      description:
        'Interactive 3D carousel built with CSS preserve-3d, dynamic angle and Z-radius math, keyboard and touch swipe controls, auto-rotation, CRUD form validation, and localStorage persistence.',
      highlights: [
        'Dynamic 3D ring geometry recalculated automatically for any number of cards.',
        'Accessible navigation via controls, dot indicators, arrow keys, and mobile swipe.',
        'Create, remove, and restore items with localStorage persistence and toast alerts.'
      ],
      tags: ['CSS 3D', 'Vanilla JS', 'localStorage', 'Touch Gestures', 'UI Micro-interactions'],
      github: 'https://github.com/VictoriaBetancourt',
      demo: null
    }
  },
  validacion: {
    es: {
      title: 'Motor de Validación de Formularios',
      subtitle: 'ARQUITECTURA MODULAR JS · UX DE VALIDACIÓN',
      description:
        'Motor modular de validación frontend para registro de eventos tecnológicos. Señala visualmente la posición exacta del error carácter por carácter y guía al usuario con retroalimentación clara y accesible.',
      highlights: [
        'Marcado inline exacto del carácter o segmento inválido en tiempo real.',
        'Separación en arquitectura modular (motor_validacion.js) reutilizable entre distintas vistas.',
        'Diseño de estados de error y éxito con foco en usabilidad y accesibilidad.'
      ],
      tags: ['JavaScript ES6', 'Modular Architecture', 'Form UX', 'Regex & Parsing'],
      github: 'https://github.com/VictoriaBetancourt',
      demo: null
    },
    en: {
      title: 'Form Validation Engine',
      subtitle: 'MODULAR JS ARCHITECTURE · FORM UX',
      description:
        'Modular frontend validation engine built for tech conference registration. Highlights the exact offending character range inline and guides users with clear, accessible visual feedback.',
      highlights: [
        'Character-level inline error highlighting showing exactly where invalid input occurs.',
        'Decoupled modular validation engine reusable across multiple form views.',
        'Clean error and success UI states focused on accessibility and user clarity.'
      ],
      tags: ['JavaScript ES6', 'Modular Architecture', 'Form UX', 'Regex & Parsing'],
      github: 'https://github.com/VictoriaBetancourt',
      demo: null
    }
  }
};

/* --------------------------------------------------------------------------
   Bilingual UI Dictionary (ES / EN)
   -------------------------------------------------------------------------- */
const TRANSLATIONS = {
  es: {
    'nav.about': 'Inicio',
    'nav.professional': 'Experiencia',
    'nav.featured': 'Destacados',
    'nav.webapps': 'Web Apps',
    'nav.uicraft': 'UI & Craft',
    'nav.demos': 'Demos',
    'hero.eyebrow': 'DISPONIBLE PARA PROYECTOS FRONTEND',
    'hero.role1': 'desarrolladora',
    'hero.role2': 'frontend & UI.',
    'hero.lead':
      'Diseño y construyo interfaces web modernas, responsivas y rápidas. Con experiencia en equipo desarrollando plataformas de fútbol de fantasía (ConLuc) y aplicaciones web propias cuidando cada detalle visual y de interacción.',
    'hero.cta': 'Explora mi experiencia, proyectos y laboratorios interactivos:',
    'hero.scroll': 'Scroll',
    'sec0.title': 'Experiencia Profesional',
    'sec0.desc':
      'Trabajo en equipo real construyendo producto digital en producción, iterando interfaces interactivas, componentes escalables y experiencia de usuario.',
    'card.conluc.desc':
      'Desarrollo frontend dentro del equipo de ingeniería de ConLuc para su plataforma digital de fútbol de fantasía. Creación de vistas interactivas, componentes UI reutilizables y experiencias responsivas para gestión de plantillas, jornadas y modos competitivos.',
    'btn.company': 'ConLuc ↗',
    'sec1.title': 'Proyectos Destacados',
    'sec1.desc':
      'Aplicaciones frontend principales donde combino diseño visual cuidado, tipado sólido y experiencia de usuario fluida en web y móvil.',
    'sec2.title': 'Aplicaciones & Sitios Web',
    'sec2.desc':
      'Proyectos publicados en GitHub y GitHub Pages: tiendas, portales institucionales, herramientas interactivas y sistemas de catálogo.',
    'sec3.title': 'Interfaces, Componentes & Craft UI',
    'sec3.desc':
      'Componentes frontend construidos desde cero para dominar CSS 3D, validación avanzada, accesibilidad y arquitectura limpia en JavaScript. Prueba las mini-demos en vivo directamente en cada tarjeta.',
    'sec4.title': 'Frontend Lab — Demos Interactivos',
    'sec4.desc':
      'Gráficos WebGL y shaders corriendo en tiempo real en el navegador — mueve el cursor o cambia de modo.',
    'card.ollie.desc':
      'Aplicación web frontend desarrollada en TypeScript con arquitectura modular de componentes, estados claros y diseño adaptable de escritorio a móvil. Enfocada en ofrecer una interfaz limpia, veloz y pulida.',
    'card.nailify.desc':
      'Plataforma web desplegada en Vercel con enfoque visual editorial para el universo de nail art y manicure. Combina estética moderna, tarjetas limpias y navegación fluida para cualquier dispositivo.',
    'card.grp.desc':
      'Sistema web de Gestión de Recursos Públicos (GRP) multi-estado con autenticación y control por rol en Supabase. Incluye panel ejecutivo con métricas de balance financiero por municipios, gestión de patrimonio cultural y gráficas interactivas en Plotly.',
    'card.tamal.desc':
      'Sitio web comercial gastronómico con catálogo interactivo y personalidad visual cálida. Desplegado en GitHub Pages con JavaScript y maquetación responsive.',
    'card.tese.desc':
      'Interfaz web institucional para gestión y consulta del estacionamiento del TESE. Maquetación semántica enfocada en claridad visual, rapidez y facilidad de uso.',
    'card.analizador.desc':
      'Aplicación web de análisis interactivo preparada para integrarse con flujo serverless. Interfaz minimalista centrada en entrada rápida y lectura clara de resultados.',
    'card.libreria.desc':
      'Sistema web de librería con organización visual de catálogo, jerarquía tipográfica clara y estructura orientada a exploración de títulos e inventario.',
    'card.carrusel.desc':
      'Carrusel 3D interactivo en CSS preserve-3d con cálculo dinámico de ángulos, navegación por teclado/swipe, auto-rotación y persistencia CRUD en localStorage. ¡Gíralo arriba!',
    'card.validacion.desc':
      'Motor modular de validación frontend que detecta y subraya exactamente el carácter inválido en tiempo real con mensajes claros. ¡Escribe un correo arriba para probarlo!',
    'btn.details': 'Detalles',
    'btn.live': 'Ver sitio ↗',
    'btn.demo': 'Live Demo ↗',
    'pillar1.kicker': '01 · UI & Layout',
    'pillar1.title': 'Diseño Responsivo & Sistemas Visuales',
    'pillar1.desc':
      'Maquetación semántica en HTML5, CSS Grid/Flexbox, tipografía fluida y tokens consistentes pensados primero para la claridad del usuario.',
    'pillar2.kicker': '02 · Ingeniería Frontend',
    'pillar2.title': 'JavaScript Moderno & TypeScript',
    'pillar2.desc':
      'Componentes modulares, manejo de estado limpio, validaciones precisas, consumo de APIs y código legible listo para crecer en equipo.',
    'pillar3.kicker': '03 · Interacción & Performance',
    'pillar3.title': 'Micro-interacciones & Despliegue Web',
    'pillar3.desc':
      'Animaciones fluidas a 60fps, transformaciones 3D, accesibilidad y publicación continua en Vercel y GitHub Pages.',
    'demo.title': 'CAMPOS REACTIVOS EN TIEMPO REAL',
    'demo.sub': 'Shaders GLSL ejecutándose en WebGL — mueve el cursor para deformar el campo.',
    'footer.kicker': 'Construido con',
    'footer.back': 'Volver arriba ↑'
  },
  en: {
    'nav.about': 'About',
    'nav.professional': 'Experience',
    'nav.featured': 'Featured',
    'nav.webapps': 'Web Apps',
    'nav.uicraft': 'UI Craft',
    'nav.demos': 'Demos',
    'hero.eyebrow': 'AVAILABLE FOR FRONTEND PROJECTS',
    'hero.role1': 'frontend developer',
    'hero.role2': '& UI craftsman.',
    'hero.lead':
      'I design and build modern, responsive, and fast web interfaces. Experienced working on a production fantasy football team (ConLuc) as well as crafting independent web apps with strong focus on visual polish and micro-interactions.',
    'hero.cta': 'Explore my experience, projects, and interactive frontend labs:',
    'hero.scroll': 'Scroll',
    'sec0.title': 'Professional Experience',
    'sec0.desc':
      'Hands-on production team experience building interactive digital products, scalable UI components, and responsive user journeys.',
    'card.conluc.desc':
      'Frontend development within the ConLuc engineering team building a fantasy football digital platform. Crafted interactive views, reusable UI components, and responsive workflows for squad management, matchdays, and competitive modes.',
    'btn.company': 'ConLuc ↗',
    'sec1.title': 'Featured Projects',
    'sec1.desc':
      'Flagship frontend applications combining refined visual direction, typed component architecture, and smooth user experiences across desktop and mobile.',
    'sec2.title': 'Web Applications & Sites',
    'sec2.desc':
      'Projects published on GitHub and GitHub Pages: storefronts, institutional portals, interactive web utilities, and catalog interfaces.',
    'sec3.title': 'Interfaces, Components & UI Craft',
    'sec3.desc':
      'Handcrafted frontend components built from scratch to master CSS 3D, character-level form validation, accessibility, and modular JavaScript. Try the live mini-demos inside each card.',
    'sec4.title': 'Frontend Lab — Interactive Demos',
    'sec4.desc':
      'Real-time WebGL shaders running directly in your browser — move your cursor or switch modes.',
    'card.ollie.desc':
      'Frontend web application crafted in TypeScript with a modular component architecture, clear interactive states, and seamless desktop-to-mobile responsiveness.',
    'card.nailify.desc':
      'Production web app deployed on Vercel with an editorial visual aesthetic for nail art and studio care. Blends modern styling, clean cards, and fluid navigation.',
    'card.grp.desc':
      'Multi-state Government Resource Planning (GRP) web system powered by Supabase role/state authentication. Features an interactive executive dashboard for municipal financial balances, cultural heritage assets, and live Plotly visualizations.',
    'card.tamal.desc':
      'Interactive culinary storefront featuring warm brand aesthetics and an online menu catalog. Deployed on GitHub Pages with responsive HTML, CSS, and JavaScript.',
    'card.tese.desc':
      'Institutional web interface for TESE campus parking consultation and management. Semantic layout built for visual clarity and fast lookup.',
    'card.analizador.desc':
      'Interactive browser analyzer web tool built to connect with a serverless workflow. Minimal UI focused on quick input and clear output.',
    'card.libreria.desc':
      'Digital bookstore interface organized around visual catalog hierarchy, crisp typography, and streamlined title browsing.',
    'card.carrusel.desc':
      'Interactive CSS preserve-3d carousel with dynamic angle math, keyboard & swipe controls, auto-rotation, and localStorage persistence. Spin it above!',
    'card.validacion.desc':
      'Modular frontend validation engine highlighting the exact invalid character position in real time with actionable feedback. Type an email above to test it!',
    'btn.details': 'Details',
    'btn.live': 'Live Site ↗',
    'btn.demo': 'Live Demo ↗',
    'pillar1.kicker': '01 · UI & Layout',
    'pillar1.title': 'Responsive Design & Visual Systems',
    'pillar1.desc':
      'Semantic HTML5, CSS Grid/Flexbox, fluid typography, and consistent design tokens crafted around user clarity.',
    'pillar2.kicker': '02 · Frontend Engineering',
    'pillar2.title': 'Modern JavaScript & TypeScript',
    'pillar2.desc':
      'Modular components, clean state management, precise form validation, API integration, and maintainable team-ready code.',
    'pillar3.kicker': '03 · Motion & Delivery',
    'pillar3.title': 'Micro-Interactions & Production Deploy',
    'pillar3.desc':
      'Silky 60fps animations, 3D transforms, accessibility, and continuous web deployment on Vercel and GitHub Pages.',
    'demo.title': 'REAL-TIME REACTIVE SHADER FIELD',
    'demo.sub': 'Custom GLSL shaders running in WebGL — move your cursor to warp the field.',
    'footer.kicker': 'Built with',
    'footer.back': 'Back to top ↑'
  }
};

let currentLang = 'es';

/* --------------------------------------------------------------------------
   Navigation, Scroll Reveals & Dynamic Section Accents
   -------------------------------------------------------------------------- */
function initNavigationAndAccents() {
  const nav = document.getElementById('nav');
  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const navPills = document.querySelectorAll('.nav-pill');

  // Initialize each section's own local --section-accent so cards always keep their section's hue
  document.querySelectorAll('[data-accent]').forEach((section) => {
    section.style.setProperty('--section-accent', section.dataset.accent);
  });

  // Navbar scroll glass
  function onScroll() {
    if (window.scrollY > 40) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile drawer
  menuBtn?.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(isOpen));
  });

  document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      menuBtn?.setAttribute('aria-expanded', 'false');
    });
  });

  // Scroll reveal observer
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -45px 0px' }
  );

  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  // Dynamic :root --accent and active nav pill
  const accentObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const accent = entry.target.dataset.accent;
          if (accent) {
            document.documentElement.style.setProperty('--accent', accent);
          }
          const id = entry.target.id;
          navPills.forEach((pill) => {
            pill.classList.toggle('active', pill.getAttribute('href') === `#${id}`);
          });
        }
      });
    },
    { threshold: 0.28 }
  );

  document.querySelectorAll('[data-accent]').forEach((sec) => accentObserver.observe(sec));
}

/* --------------------------------------------------------------------------
   Bilingual Switcher (ES / EN)
   -------------------------------------------------------------------------- */
function initLanguageToggle() {
  const toggleBtn = document.getElementById('lang-toggle');
  if (!toggleBtn) return;

  function applyLang(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    toggleBtn.textContent = lang === 'es' ? 'EN' : 'ES';
    toggleBtn.title = lang === 'es' ? 'Switch to English' : 'Cambiar a Español';

    const dict = TRANSLATIONS[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key]) el.textContent = dict[key];
    });
  }

  toggleBtn.addEventListener('click', () => {
    applyLang(currentLang === 'es' ? 'en' : 'es');
  });
}

/* --------------------------------------------------------------------------
   Mini Live Widget 1: Interactive 3D Carousel (inside Carrusel 3D card)
   -------------------------------------------------------------------------- */
function initMiniCarousel() {
  const ring = document.getElementById('mini-3d-ring');
  const prevBtn = document.getElementById('mini-prev');
  const nextBtn = document.getElementById('mini-next');
  const label = document.getElementById('mini-counter');
  if (!ring || !prevBtn || !nextBtn) return;

  const pets = [
    { name: 'Zeus', species: 'PERRO · BULLDOG', meta: '36 meses · 11 kg' },
    { name: 'Kira', species: 'GATO · EUROPEO', meta: '8 meses · 3.2 kg' },
    { name: 'Thor', species: 'PERRO · GOLDEN', meta: '14 meses · 28 kg' },
    { name: 'Copito', species: 'CONEJO · BELIER', meta: '6 meses · 1.8 kg' }
  ];

  const step = 360 / pets.length;
  const radius = 108;
  let angle = 0;
  let index = 0;

  pets.forEach((pet, i) => {
    const card = document.createElement('div');
    card.className = 'mini-pet-card';
    card.style.transform = `rotateY(${i * step}deg) translateZ(${radius}px)`;
    card.innerHTML = `
      <span class="mini-pet-badge">${pet.species}</span>
      <div>
        <div class="mini-pet-name">${pet.name}</div>
        <div class="mini-pet-meta">${pet.meta}</div>
      </div>
    `;
    ring.appendChild(card);
  });

  function update() {
    ring.style.transform = `rotateY(${angle}deg)`;
    if (label) label.textContent = `${((index % pets.length) + pets.length) % pets.length + 1}/${pets.length}`;
  }

  prevBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    angle += step;
    index -= 1;
    update();
  });

  nextBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    angle -= step;
    index += 1;
    update();
  });

  update();
}

/* --------------------------------------------------------------------------
   Mini Live Widget 2: Character-Level Form Validation Preview
   -------------------------------------------------------------------------- */
function initMiniValidator() {
  const input = document.getElementById('mini-val-email');
  const feedback = document.getElementById('mini-val-feedback');
  if (!input || !feedback) return;

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }

  function validate(val) {
    if (!val.trim()) {
      input.classList.remove('is-error');
      feedback.classList.remove('is-error');
      feedback.textContent =
        currentLang === 'es' ? '✓ Listo para validar en tiempo real' : '✓ Ready for real-time validation';
      return;
    }

    const badSpace = val.indexOf(' ');
    if (badSpace !== -1) {
      input.classList.add('is-error');
      feedback.classList.add('is-error');
      const before = escapeHtml(val.slice(0, badSpace));
      const after = escapeHtml(val.slice(badSpace + 1));
      feedback.innerHTML = `✗ "${before}<span class="val-mark">␣</span>${after}" — ${
        currentLang === 'es' ? 'espacio no permitido en pos ' + (badSpace + 1) : 'space not allowed at pos ' + (badSpace + 1)
      }`;
      return;
    }

    const atIdx = val.indexOf('@');
    if (atIdx === -1) {
      input.classList.add('is-error');
      feedback.classList.add('is-error');
      feedback.innerHTML = `✗ <span class="val-mark">${escapeHtml(val)}</span> — ${
        currentLang === 'es' ? 'falta símbolo "@"' : 'missing "@" symbol'
      }`;
      return;
    }

    const domain = val.slice(atIdx + 1);
    if (!domain.includes('.') || domain.endsWith('.')) {
      input.classList.add('is-error');
      feedback.classList.add('is-error');
      const userPart = escapeHtml(val.slice(0, atIdx + 1));
      feedback.innerHTML = `✗ ${userPart}<span class="val-mark">${escapeHtml(domain || '___')}</span> — ${
        currentLang === 'es' ? 'dominio incompleto (ej. .com)' : 'incomplete domain (e.g. .com)'
      }`;
      return;
    }

    input.classList.remove('is-error');
    feedback.classList.remove('is-error');
    feedback.textContent =
      currentLang === 'es' ? '✓ Formato válido detectado sin errores' : '✓ Valid format — zero errors detected';
  }

  input.addEventListener('input', (e) => validate(e.target.value));
  validate(input.value);
}

/* --------------------------------------------------------------------------
   Project Detail Modal
   -------------------------------------------------------------------------- */
function initProjectModal() {
  const backdrop = document.getElementById('project-modal');
  const closeBtn = document.getElementById('modal-close');
  const titleEl = document.getElementById('modal-title');
  const subtitleEl = document.getElementById('modal-subtitle');
  const descEl = document.getElementById('modal-desc');
  const listEl = document.getElementById('modal-highlights');
  const tagsEl = document.getElementById('modal-tags');
  const actionsEl = document.getElementById('modal-actions');

  if (!backdrop) return;

  function openModal(projectKey) {
    const projectSet = PROJECT_DETAILS[projectKey];
    if (!projectSet) return;
    const data = projectSet[currentLang] || projectSet.es;

    titleEl.textContent = data.title;
    subtitleEl.textContent = data.subtitle;
    descEl.textContent = data.description;

    listEl.innerHTML = data.highlights.map((h) => `<li>${h}</li>`).join('');
    tagsEl.innerHTML = data.tags.map((t) => `<span class="tech-tag">${t}</span>`).join('');

    let btns = '';
    if (data.demo) {
      btns += `<a href="${data.demo}" target="_blank" rel="noopener noreferrer" class="btn-card-primary">${
        currentLang === 'es' ? 'Abrir Demo ↗' : 'Open Live Demo ↗'
      }</a>`;
    }
    if (data.github) {
      btns += `<a href="${data.github}" target="_blank" rel="noopener noreferrer" class="btn-card-secondary">GitHub ↗</a>`;
    }
    actionsEl.innerHTML = btns;

    backdrop.classList.add('open');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    backdrop.classList.remove('open');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-project-modal]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(btn.dataset.projectModal);
    });
  });

  closeBtn?.addEventListener('click', closeModal);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && backdrop.classList.contains('open')) closeModal();
  });
}

/* --------------------------------------------------------------------------
   Boot
   -------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  initNavigationAndAccents();
  initLanguageToggle();
  initMiniCarousel();
  initMiniValidator();
  initProjectModal();
  initHeroShader?.();
  initSectionShader?.('sc-ui', [0.04, 0.52, 0.24], 0.25);
  initInteractiveDemo?.();
});
})();
