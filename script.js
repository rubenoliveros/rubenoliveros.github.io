/**
 * RUBÉN OLIVEROS - EXECUTIVE ENGINEERING PORTFOLIO (V2 HIGH-IMPACT)
 * EN-first bilingual engine, synced EN/ES PDF resumes, click-through case modal,
 * QR/vCard modal, mobile navigation drawer, and theme switcher.
 */

(function () {
  'use strict';

  const CONTACT_DATA = {
    firstName: 'Rubén',
    lastName: 'Oliveros',
    titleEn: 'Automation & AI Engineering Leader | RPA, Python & SQL',
    titleEs: 'Líder de Ingeniería en Automatización e IA | RPA, Python y SQL',
    orgEn: 'Independent Automation Consulting',
    orgEs: 'Consultoría Independiente de Automatización',
    phone: '+573022317262',
    email: 'ruben.oliveros@gmail.com',
    url: 'https://rubenoliveros.github.io/',
    linkedIn: 'https://www.linkedin.com/in/rubenoliveros',
    city: 'Medellín',
    state: 'Antioquia',
    country: 'Colombia',
    noteEn: 'Enterprise automation, RPA (UiPath, Power Automate), Python/SQL pipelines, and audited production AI.',
    noteEs: 'Automatización empresarial, RPA (UiPath, Power Automate), pipelines Python/SQL e IA auditada en producción.'
  };

  const RESUME_FILES = {
    en: { href: 'assets/Ruben_Oliveros_Resume_EN.pdf', download: 'Ruben_Oliveros_Resume_EN.pdf' },
    es: { href: 'assets/Ruben_Oliveros_CV_ES.pdf', download: 'Ruben_Oliveros_CV_ES.pdf' }
  };

  const WHATSAPP_URLS = {
    en: 'https://wa.me/573022317262?text=Hi%20Rub%C3%A9n%2C%20I%20reviewed%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20role%20or%20automation%20project.',
    es: 'https://wa.me/573022317262?text=Hola%20Rub%C3%A9n%2C%20revis%C3%A9%20tu%20portafolio%20y%20me%20gustar%C3%ADa%20conversar%20sobre%20una%20vacante%20o%20un%20proyecto%20de%20automatizaci%C3%B3n.'
  };

  const EMAIL_URLS = {
    en: 'mailto:ruben.oliveros@gmail.com?subject=Role%20or%20Automation%20Consulting%20Inquiry',
    es: 'mailto:ruben.oliveros@gmail.com?subject=Consulta%20sobre%20rol%20o%20proyecto%20de%20automatizaci%C3%B3n'
  };

  const CASE_DETAILS = {
    sap: {
      en: {
        meta: 'Independent Consultant · 2025 - Present',
        title: 'Automated Monthly Financial Close (SAP to Oracle)',
        bullets: [
          'Built for a Tier-1 telecommunications multinational: automated SAP FAGLL03 exports with Power Automate and Power Automate Desktop, processed in Python and SQL Server Express.',
          'Unified conflicting classification rules across three regional teams into SQL stored procedures classifying 99.9% of ~170,000 monthly transactions in a single batch.',
          'Routed ~200 monthly edge cases through Azure OpenAI (structured output + fixed class list), Microsoft Teams human approval, and an audit log tracking real accuracy.',
          'Batch loading cut database load time from 15 minutes to 42 seconds (95% faster) and end-to-end monthly close from 7 days to 30 minutes.',
          'Relational staging (stg.*) and audit (ctl.*) schemas with per-run RunID traceability and 12 indexed key families guarantee idempotent reruns.'
        ],
        tags: ['Power Automate', 'Python', 'SQL Server', 'Azure OpenAI', 'Power BI', 'Oracle FCCS']
      },
      es: {
        meta: 'Consultor Independiente · 2025 - Actualidad',
        title: 'Cierre Financiero Automatizado (SAP a Oracle)',
        bullets: [
          'Construido para una multinacional de telecomunicaciones Tier-1: extracción contable SAP FAGLL03 con Power Automate y Power Automate Desktop, procesada en Python y SQL Server Express.',
          'Reglas de clasificación unificadas entre tres unidades regionales en procedimientos SQL que clasifican el 99.9% de ~170,000 transacciones mensuales en un solo lote.',
          '~200 casos borde al mes pasan por Azure OpenAI (salida estructurada y catálogo cerrado), aprobación humana en Teams y bitácora de auditoría.',
          'La carga por lotes redujo el tiempo de base de datos de 15 minutos a 42 segundos (95% menos) y el cierre mensual de 7 días a 30 minutos.',
          'Esquemas stg.* y ctl.* con trazabilidad por RunID y 12 familias de llaves indexadas garantizan reejecuciones idempotentes.'
        ],
        tags: ['Power Automate', 'Python', 'SQL Server', 'Azure OpenAI', 'Power BI', 'Oracle FCCS']
      }
    },
    accelirate: {
      en: {
        meta: 'Accelirate · 2023 - 2025',
        title: 'Enterprise Bot Fleet Leadership & SLA Recovery',
        bullets: [
          'Regional Lead governing 75+ complex production automations under the AcceliOPS pooled model (600 to 900 Agile Points/month), decoupling fleet growth from linear headcount.',
          'Supported 104 production bots for a US enterprise healthcare network across EPIC, GHX, and PeopleSoft (121+ incidents resolved per quarter under strict clinical SLAs).',
          'Maintained 44 production bots for a global entertainment enterprise at 100% availability with zero open incidents, tracked via UiPath Insights.',
          'Designed 200 ms debounce filters cutting false network-latency alerts by 85%, and resolved recurring cent-rounding exceptions with a +/- $0.05 tolerance rule.',
          'Built a regional Community of Practice for remote engineers: hiring, 1:1s, mentoring, code reviews, and performance management.'
        ],
        tags: ['UiPath', 'Orchestrator', 'UiPath Insights', 'EPIC / GHX / PeopleSoft', 'Team Leadership']
      },
      es: {
        meta: 'Accelirate · 2023 - 2025',
        title: 'Liderazgo de Flotas RPA y Recuperación de SLAs',
        bullets: [
          'Regional Lead gobernando más de 75 automatizaciones complejas bajo el modelo compartido AcceliOPS (600 a 900 puntos Agile al mes).',
          'Soporte a 104 bots en producción para una red hospitalaria en EE. UU. sobre EPIC, GHX y PeopleSoft (121+ incidentes trimestrales bajo SLAs clínicos).',
          '44 bots en producción para una empresa global de entretenimiento al 100% de disponibilidad y cero incidentes abiertos con UiPath Insights.',
          'Filtros debounce de 200 ms redujeron en 85% las falsas alertas por latencia de red; corrección de redondeos con tolerancia de +/- $0.05.',
          'Creación de una Comunidad de Práctica regional para ingenieros remotos: contratación, 1:1s, mentoría y desempeño.'
        ],
        tags: ['UiPath', 'Orchestrator', 'UiPath Insights', 'EPIC / GHX / PeopleSoft', 'Liderazgo']
      }
    },
    neostella: {
      en: {
        meta: 'Neostella · 2021 - 2023',
        title: 'Mortgage, Banking & Document Automation',
        bullets: [
          'Designed, developed, and maintained 50+ production robots in UiPath Orchestrator supporting 71 processes and 99 sub-processes across North American mortgage, banking, insurance, and logistics clients.',
          'Achieved 99.8% transactional accuracy (~500 daily complex transactions) and cut bot maintenance overhead by ~30% through REFramework standardization.',
          'Automated loan workflows in Encompass (ICE Mortgage Technology) via APIs and UiPath bots, and integrated MeridianLink SmartAPI v2.7 over TLS 1.2+.',
          'Refactored a legacy 64-branch automation into a single modular flow in under 1 week, and deployed UiPath AI Center and Document Understanding.'
        ],
        tags: ['UiPath REFramework', '50+ Robots', 'Document Understanding', 'Encompass API', 'MeridianLink']
      },
      es: {
        meta: 'Neostella · 2021 - 2023',
        title: 'Automatización Hipotecaria, Bancaria y Documental',
        bullets: [
          'Diseño, desarrollo y mantenimiento de más de 50 robots en producción en UiPath Orchestrator (71 procesos y 99 subprocesos) para clientes de hipotecas, banca, seguros y logística en Norteamérica.',
          '99.8% de precisión transaccional (~500 transacciones diarias complejas) y reducción de ~30% en carga de mantenimiento mediante estandarización en REFramework.',
          'Automatización de flujos de crédito en Encompass (ICE Mortgage Technology) vía APIs y bots UiPath, e integración con MeridianLink SmartAPI v2.7 sobre TLS 1.2+.',
          'Refactorización en menos de 1 semana de una automatización heredada de 64 ramas a un flujo modular único, más despliegue de AI Center y Document Understanding.'
        ],
        tags: ['UiPath REFramework', '50+ Robots', 'Document Understanding', 'Encompass API', 'MeridianLink']
      }
    }
  };

  const TRANSLATIONS = {
    en: {
      docTitle: 'Rubén Oliveros | Automation & AI Engineering Leader',
      navServices: 'What I Do',
      navImpact: 'Impact',
      navProjects: 'Projects',
      navContact: 'Contact',
      railTop: 'Overview',
      btnQrShort: 'QR',
      statusBadge: 'Remote Roles (US / Global) & Consulting',
      heroEyebrow: 'Automation & AI Engineering Leader',
      heroHeadline: "I build and run enterprise automations that don't break.",
      heroSummary: '20+ years in engineering. I help US and global teams replace manual work with reliable RPA bots, Python & SQL pipelines, and audited AI.',
      ctaResume: 'Resume (PDF)',
      ctaBookShort: 'Book 30 min',
      ctaBookCall: 'Book a 30-min call',
      calHint: 'Pick a Tue/Thu slot to walk through a role or bottleneck.',
      waHint: 'Prefer to talk right away? Send a direct message.',
      ctaEmail: 'Email',
      metaLine1: 'Medellín, CO · Remote',
      metaLine2: 'English C2 · 23+ UiPath Certs',
      metric1Val: '7d → 30m',
      metric1: 'Monthly financial close (load cut 95%)',
      metric2: 'Production bots governed & supported',
      metric3: 'Enterprise robots built at 99.8% accuracy',
      metric4: 'False alerts cut (200 ms debounce filter)',
      secServicesTitle: 'What I Do',
      pil1Title: 'RPA & Bot Operations',
      pil1Body: 'Build, stabilize, and lead UiPath and Power Automate bot fleets under strict SLAs.',
      pil2Title: 'Automated Data Pipelines',
      pil2Body: 'Connect ERPs (SAP, Oracle) and APIs with Python & SQL so reports run in seconds, not days.',
      pil3Title: 'Safe Production AI',
      pil3Body: 'Add Azure OpenAI where fixed rules fall short, with human approval in Teams and audit logs.',
      secImpactTitle: 'Selected Impact',
      linkFullLinkedIn: 'Full history on LinkedIn ↗',
      case1Metric: '170k/mo',
      case1Meta: 'Independent Consultant · 2025 - Present',
      case1Title: 'Automated Monthly Financial Close (SAP to Oracle)',
      case1Short: 'Replaced a 7-day manual close across 170k+ monthly transactions with a 30-minute SQL and Azure OpenAI pipeline.',
      case2Metric: '100+ bots',
      case2Meta: 'Accelirate · 2023 - 2025',
      case2Title: 'Enterprise Bot Fleet Leadership & SLA Recovery',
      case2Short: 'Led pooled RPA operations across 75+ governed automations, including 104 healthcare bots and 44 entertainment bots at 100% availability.',
      case3Metric: '50+ bots',
      case3Meta: 'Neostella · 2021 - 2023',
      case3Title: 'Mortgage, Banking & Document Automation',
      case3Short: 'Built and maintained 50+ UiPath robots (71 processes) at 99.8% accuracy, cutting maintenance overhead by 30%.',
      btnDetails: 'Details →',
      secProjTitle: 'Public Projects',
      linkAllGitHub: 'All on GitHub ↗',
      proj1Short: 'Synthetic SAP-to-Oracle ledger pipeline with RunID idempotency and a 170k-row batch benchmark.',
      proj2Short: 'Interactive RabbitMQ & Kafka simulators for idempotent consumers, retries, DLQs, and reconciliation.',
      badgeLiveDemo: 'Live Demo',
      badgeMcp: 'MCP · 20/20 Evals',
      proj3Short: 'Stateless read-only Python MCP server over bot-fleet and ledger SQL data with SQL guardrails and 20-question evals.',
      badgeAiAgents: 'FastAPI · AI',
      proj4Short: 'AI operational hub for eCommerce agencies: retainer margin alerts, idempotent webhooks, and LLM p95 telemetry.',
      linkRepo: 'Repository ↗',
      linkLiveDemo: 'Live Simulator ↗',
      contactTitle: "Let's talk.",
      contactSub: 'Hiring for a remote automation role or reviewing a workflow for consulting? Reach out directly.',
      ctaWhatsapp: 'Message on WhatsApp now',
      btnOpenQr: 'QR / vCard',
      copyPill: 'Copy link',
      footerLoc: 'Medellín, Colombia',
      footerResume: 'Resume (PDF)',
      footerMore: 'Beyond Work',
      moreDocTitle: 'Rubén Oliveros | Beyond Work',
      backPortfolio: '← Back to Portfolio',
      moreEyebrow: 'Off the Clock',
      moreTitle: 'Beyond Work.',
      moreSub: 'Creative builds, music, and side experiments outside enterprise automation.',
      moreSecTitle: 'Creative & Side Builds',
      cumbiaKind: 'Music & Web',
      cumbiaFullDesc: 'Web project for a psychedelic cumbia and surf-rock band, exploring interactive audio effects and visualizers with JavaScript and the Web Audio API.',
      moreNextBadge: 'More Coming',
      moreNextTitle: 'Other Experiments',
      moreNextDesc: 'This corner holds personal tools, music projects, and creative web builds as they go public, kept separate from my core engineering portfolio.',
      qrBadge: 'Digital Business Card',
      qrTitle: 'Scan or Save Contact',
      btnSaveContact: 'Save Contact (.vcf)',
      toastCopied: 'Link copied to clipboard',
      toastVcard: 'Contact card (.vcf) downloaded'
    },
    es: {
      docTitle: 'Rubén Oliveros | Líder de Ingeniería en Automatización e IA',
      navServices: 'Qué Hago',
      navImpact: 'Impacto',
      navProjects: 'Proyectos',
      navContact: 'Contacto',
      railTop: 'Inicio',
      btnQrShort: 'QR',
      statusBadge: 'Roles Remotos (EE. UU. / Global) y Consultoría',
      heroEyebrow: 'Líder de Ingeniería en Automatización e IA',
      heroHeadline: 'Construyo y opero automatizaciones empresariales que no fallan.',
      heroSummary: '20+ años en ingeniería. Ayudo a equipos en EE. UU. y globales a reemplazar trabajo manual con bots RPA confiables, pipelines Python y SQL e IA auditada.',
      ctaResume: 'CV (PDF)',
      ctaBookShort: 'Agendar 30 min',
      ctaBookCall: 'Agendar 30 minutos',
      calHint: 'Elige un espacio (mar/jue) para revisar un rol o cuello de botella.',
      waHint: '¿Prefieres hablar de una vez? Escríbeme directo.',
      ctaEmail: 'Correo',
      metaLine1: 'Medellín, CO · Remoto',
      metaLine2: 'Inglés C2 · 23+ Certs UiPath',
      metric1Val: '7d → 30m',
      metric1: 'Cierre financiero mensual (carga -95%)',
      metric2: 'Bots en producción gobernados y soportados',
      metric3: 'Robots empresariales al 99.8% de precisión',
      metric4: 'Menos falsas alertas (filtro 200 ms)',
      secServicesTitle: 'Qué Hago',
      pil1Title: 'RPA y Operación de Bots',
      pil1Body: 'Construyo, estabilizo y lidero flotas de UiPath y Power Automate bajo SLAs exigentes.',
      pil2Title: 'Pipelines de Datos Automatizados',
      pil2Body: 'Conecto ERPs (SAP, Oracle) y APIs con Python y SQL para que reportes corran en segundos, no días.',
      pil3Title: 'IA Segura en Producción',
      pil3Body: 'Integro Azure OpenAI donde las reglas fijas no bastan, con aprobación en Teams y auditoría.',
      secImpactTitle: 'Impacto Destacado',
      linkFullLinkedIn: 'Trayectoria completa en LinkedIn ↗',
      case1Metric: '170k/mes',
      case1Meta: 'Consultor Independiente · 2025 - Actualidad',
      case1Title: 'Cierre Financiero Automatizado (SAP a Oracle)',
      case1Short: 'Reemplacé un cierre manual de 7 días (170k+ transacciones/mes) por un pipeline de 30 minutos en SQL y Azure OpenAI.',
      case2Metric: '100+ bots',
      case2Meta: 'Accelirate · 2023 - 2025',
      case2Title: 'Liderazgo de Flotas RPA y Recuperación de SLAs',
      case2Short: 'Lideré operación compartida sobre 75+ automatizaciones, incluyendo 104 bots de salud y 44 de entretenimiento al 100% de disponibilidad.',
      case3Metric: '50+ bots',
      case3Meta: 'Neostella · 2021 - 2023',
      case3Title: 'Automatización Hipotecaria, Bancaria y Documental',
      case3Short: 'Construí y mantuve 50+ robots UiPath (71 procesos) al 99.8% de precisión, bajando el mantenimiento en 30%.',
      btnDetails: 'Ver detalle →',
      secProjTitle: 'Proyectos Públicos',
      linkAllGitHub: 'Ver todo en GitHub ↗',
      proj1Short: 'Pipeline contable sintético SAP a Oracle con idempotencia por RunID y benchmark de 170k filas.',
      proj2Short: 'Simuladores interactivos de RabbitMQ y Kafka para consumidores idempotentes, reintentos y DLQ.',
      badgeLiveDemo: 'Demo en vivo',
      badgeMcp: 'MCP · 20/20 Evals',
      proj3Short: 'Servidor MCP stateless en Python de solo lectura sobre bots y ledger SQL con guardrails y evaluación de 20 preguntas.',
      badgeAiAgents: 'FastAPI · IA',
      proj4Short: 'Hub operativo con IA para agencias eCommerce: alertas de margen, webhooks idempotentes y telemetría LLM p95.',
      linkRepo: 'Repositorio ↗',
      linkLiveDemo: 'Simulador en vivo ↗',
      contactTitle: 'Conversemos.',
      contactSub: '¿Buscas un líder remoto de automatización o evaluar un flujo para consultoría? Escríbeme.',
      ctaWhatsapp: 'Escríbeme por WhatsApp ahora',
      btnOpenQr: 'QR / vCard',
      copyPill: 'Copiar enlace',
      footerLoc: 'Medellín, Colombia',
      footerResume: 'CV (PDF)',
      footerMore: 'Fuera del trabajo',
      moreDocTitle: 'Rubén Oliveros | Fuera del trabajo',
      backPortfolio: '← Volver al portafolio',
      moreEyebrow: 'Fuera del trabajo',
      moreTitle: 'Más allá del trabajo.',
      moreSub: 'Proyectos creativos, música y experimentos fuera de la automatización empresarial.',
      moreSecTitle: 'Proyectos Creativos y Personales',
      cumbiaKind: 'Música y Web',
      cumbiaFullDesc: 'Proyecto web para una banda de cumbia psicodélica y surf rock, explorando efectos de audio interactivos y visualizadores con JavaScript y Web Audio API.',
      moreNextBadge: 'Próximamente',
      moreNextTitle: 'Otros Experimentos',
      moreNextDesc: 'Este espacio reúne herramientas personales, proyectos musicales y sitios creativos a medida que se publican, separados del portafolio profesional.',
      qrBadge: 'Tarjeta Digital',
      qrTitle: 'Escanea o Guarda mi Contacto',
      btnSaveContact: 'Guardar Contacto (.vcf)',
      toastCopied: 'Enlace copiado al portapapeles',
      toastVcard: 'Tarjeta de contacto (.vcf) descargada'
    }
  };

  let currentLang = localStorage.getItem('ro_lang') || 'en';
  let currentTheme = localStorage.getItem('ro_theme') ||
    (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  let activeCaseKey = null;
  let lastTriggerEl = null;

  const htmlRoot = document.documentElement;
  const metaThemeColor = document.getElementById('metaThemeColor');
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const btnLangEn = document.getElementById('btnLangEn');
  const btnLangEs = document.getElementById('btnLangEs');
  const btnMobileMenu = document.getElementById('btnMobileMenu');
  const mobileDrawer = document.getElementById('mobileDrawer');

  const btnDownloadResume = document.getElementById('btnDownloadResume');
  const footerResumeLink = document.getElementById('footerResumeLink');
  const heroEmailCta = document.getElementById('heroEmailCta');
  const contactEmailBtn = document.getElementById('contactEmailBtn');
  const contactWhatsappBtn = document.getElementById('contactWhatsappBtn');

  const caseModal = document.getElementById('caseModal');
  const caseModalMeta = document.getElementById('caseModalMeta');
  const caseModalTitle = document.getElementById('caseModalTitle');
  const caseModalBullets = document.getElementById('caseModalBullets');
  const caseModalTags = document.getElementById('caseModalTags');
  const btnCloseCaseModal = document.getElementById('btnCloseCaseModal');

  const qrModal = document.getElementById('qrModal');
  const btnOpenQrHeader = document.getElementById('btnOpenQrHeader');
  const btnOpenQrContact = document.getElementById('btnOpenQrContact');
  const btnCloseQrModal = document.getElementById('btnCloseQrModal');
  const btnSaveContact = document.getElementById('btnSaveContact');
  const btnCopyLink = document.getElementById('btnCopyLink');
  const btnCopyLinkModal = document.getElementById('btnCopyLinkModal');
  const toastBox = document.getElementById('toastBox');
  const toastMessage = document.getElementById('toastMessage');
  const scrollProgress = document.getElementById('scrollProgress');
  let calLoaded = false;

  const currentUrl = (window.location.protocol.startsWith('http') && window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1')
    ? window.location.href.split('?')[0].split('#')[0].replace(/\/$/, '') + '/'
    : 'https://rubenoliveros.github.io/';

  function syncCalTheme(theme) {
    if (typeof window.Cal !== 'function') return;
    window.Cal('ui', {
      theme: theme === 'dark' ? 'dark' : 'light',
      styles: {
        branding: { brandColor: theme === 'dark' ? '#82a6d1' : '#1e3a5f' }
      },
      hideEventTypeDetails: false,
      layout: 'month_view'
    });
  }

  function initCalEmbed() {
    if (calLoaded || !document.querySelector('.js-cal-trigger')) return;
    calLoaded = true;
    (function (C, A, L) {
      let p = function (a, ar) { a.q.push(ar); };
      let d = C.document;
      C.Cal = C.Cal || function () {
        let cal = C.Cal;
        let ar = arguments;
        if (!cal.loaded) {
          cal.ns = {};
          cal.q = cal.q || [];
          d.head.appendChild(d.createElement('script')).src = A;
          cal.loaded = true;
        }
        if (ar[0] === L) {
          const api = function () { p(api, arguments); };
          const namespace = ar[1];
          api.q = api.q || [];
          if (typeof namespace === 'string') {
            cal.ns[namespace] = cal.ns[namespace] || api;
            p(cal.ns[namespace], ar);
            p(cal, ['initNamespace', namespace]);
          } else p(cal, ar);
          return;
        }
        p(cal, ar);
      };
    })(window, 'https://app.cal.com/embed/embed.js', 'init');

    window.Cal('init', { origin: 'https://cal.com' });
    syncCalTheme(currentTheme);

    document.querySelectorAll('.js-cal-trigger').forEach((el) => {
      el.addEventListener('click', (e) => {
        if (typeof window.Cal === 'function') {
          e.preventDefault();
          syncCalTheme(currentTheme);
          window.Cal('modal', {
            calLink: 'rubenoliveros/30min',
            config: { layout: 'month_view', theme: currentTheme === 'dark' ? 'dark' : 'light' }
          });
        }
      });
    });
  }

  function initScrollSpy() {
    const sectionIds = ['top', 'what-i-do', 'impact', 'projects', 'contact'];
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
    const navLinks = document.querySelectorAll('.main-nav a[data-section], .section-rail a[data-section]');
    if (!sections.length || !navLinks.length) return;

    function updateProgressAndActive() {
      const scrollY = window.scrollY || window.pageYOffset;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollProgress && docHeight > 0) {
        const pct = Math.min(100, Math.max(0, (scrollY / docHeight) * 100));
        scrollProgress.style.width = pct + '%';
      }

      let activeId = 'top';
      if (docHeight > 0 && scrollY >= docHeight - 60) {
        activeId = 'contact';
      } else {
        const triggerOffset = 140;
        for (let i = sections.length - 1; i >= 0; i--) {
          const rect = sections[i].getBoundingClientRect();
          if (rect.top <= triggerOffset) {
            activeId = sections[i].id;
            break;
          }
        }
      }

      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('data-section') === activeId);
      });
    }

    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateProgressAndActive();
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });

    updateProgressAndActive();
  }

  function applyTheme(theme, save = true) {
    currentTheme = theme;
    htmlRoot.setAttribute('data-theme', theme);
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', theme === 'dark' ? '#161920' : '#FAFAFA');
    }
    syncCalTheme(theme);
    if (save) localStorage.setItem('ro_theme', theme);
  }

  function applyLanguage(lang) {
    const safeLang = lang === 'es' ? 'es' : 'en';
    currentLang = safeLang;
    localStorage.setItem('ro_lang', safeLang);
    htmlRoot.setAttribute('lang', safeLang);

    btnLangEn.classList.toggle('active', safeLang === 'en');
    btnLangEs.classList.toggle('active', safeLang === 'es');

    const dict = TRANSLATIONS[safeLang];
    const isMorePage = document.body && document.body.getAttribute('data-page') === 'more';
    document.title = isMorePage ? dict.moreDocTitle : dict.docTitle;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });

    const resume = RESUME_FILES[safeLang];
    [btnDownloadResume, footerResumeLink].forEach((link) => {
      if (link) {
        link.setAttribute('href', resume.href);
        link.setAttribute('download', resume.download);
      }
    });

    if (heroEmailCta) heroEmailCta.setAttribute('href', EMAIL_URLS[safeLang]);
    if (contactEmailBtn) contactEmailBtn.setAttribute('href', EMAIL_URLS[safeLang]);
    if (contactWhatsappBtn) contactWhatsappBtn.setAttribute('href', WHATSAPP_URLS[safeLang]);

    if (activeCaseKey && caseModal && !caseModal.hidden) {
      renderCaseModal(activeCaseKey);
    }
  }

  function renderCaseModal(caseKey) {
    const data = CASE_DETAILS[caseKey] && CASE_DETAILS[caseKey][currentLang];
    if (!data) return;
    caseModalMeta.textContent = data.meta;
    caseModalTitle.textContent = data.title;
    caseModalBullets.innerHTML = '';
    data.bullets.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      caseModalBullets.appendChild(li);
    });
    caseModalTags.innerHTML = '';
    data.tags.forEach((tag) => {
      const span = document.createElement('span');
      span.className = 'tech-tag';
      span.textContent = tag;
      caseModalTags.appendChild(span);
    });
  }

  function openModal(modalEl, triggerEl, focusEl) {
    if (!modalEl) return;
    lastTriggerEl = triggerEl || document.activeElement;
    modalEl.hidden = false;
    modalEl.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (focusEl) focusEl.focus();
  }

  function closeModal(modalEl) {
    if (!modalEl || modalEl.hidden) return;
    modalEl.hidden = true;
    modalEl.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (modalEl === caseModal) activeCaseKey = null;
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  function toggleMobileMenu(forceState) {
    if (!mobileDrawer || !btnMobileMenu) return;
    const willOpen = typeof forceState === 'boolean' ? forceState : mobileDrawer.hidden;
    mobileDrawer.hidden = !willOpen;
    btnMobileMenu.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
  }

  function generateVCardString() {
    const isEs = currentLang === 'es';
    return [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `N:${CONTACT_DATA.lastName};${CONTACT_DATA.firstName};;;`,
      `FN:${CONTACT_DATA.firstName} ${CONTACT_DATA.lastName}`,
      `ORG:${isEs ? CONTACT_DATA.orgEs : CONTACT_DATA.orgEn}`,
      `TITLE:${isEs ? CONTACT_DATA.titleEs : CONTACT_DATA.titleEn}`,
      `TEL;TYPE=CELL,VOICE:${CONTACT_DATA.phone}`,
      `EMAIL;TYPE=WORK,INTERNET:${CONTACT_DATA.email}`,
      `URL;TYPE=WORK:${currentUrl}`,
      `URL;TYPE=LINKEDIN:${CONTACT_DATA.linkedIn}`,
      `ADR;TYPE=WORK:;;${CONTACT_DATA.city};${CONTACT_DATA.state};;${CONTACT_DATA.country}`,
      `NOTE:${isEs ? CONTACT_DATA.noteEs : CONTACT_DATA.noteEn}`,
      'END:VCARD'
    ].join('\r\n');
  }

  function downloadVCard() {
    const blob = new Blob([generateVCardString()], { type: 'text/vcard;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.href = url;
    link.setAttribute('download', 'Ruben-Oliveros-Contact.vcf');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(TRANSLATIONS[currentLang].toastVcard);
  }

  let toastTimer = null;
  function showToast(msg) {
    if (!toastBox || !toastMessage) return;
    toastMessage.textContent = msg;
    toastBox.classList.add('active');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastBox.classList.remove('active'), 2600);
  }

  async function copyPageLink() {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(currentUrl);
      } else {
        const ta = document.createElement('textarea');
        ta.value = currentUrl;
        ta.style.position = 'fixed';
        ta.style.left = '-999999px';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      showToast(TRANSLATIONS[currentLang].toastCopied);
    } catch (err) {
      showToast(currentUrl);
    }
  }

  function init() {
    applyTheme(currentTheme, false);
    applyLanguage(currentLang);
    initCalEmbed();
    initScrollSpy();

    if (themeToggleBtn) themeToggleBtn.addEventListener('click', () => applyTheme(currentTheme === 'dark' ? 'light' : 'dark', true));
    if (btnLangEn) btnLangEn.addEventListener('click', () => applyLanguage('en'));
    if (btnLangEs) btnLangEs.addEventListener('click', () => applyLanguage('es'));

    if (btnMobileMenu) btnMobileMenu.addEventListener('click', () => toggleMobileMenu());
    if (mobileDrawer) {
      mobileDrawer.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => toggleMobileMenu(false));
      });
    }

    document.querySelectorAll('[data-case]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-case');
        activeCaseKey = key;
        renderCaseModal(key);
        openModal(caseModal, btn, btnCloseCaseModal);
      });
    });

    if (btnCloseCaseModal) btnCloseCaseModal.addEventListener('click', () => closeModal(caseModal));
    if (caseModal) {
      caseModal.addEventListener('click', (e) => {
        if (e.target === caseModal) closeModal(caseModal);
      });
    }

    if (btnOpenQrHeader) btnOpenQrHeader.addEventListener('click', () => openModal(qrModal, btnOpenQrHeader, btnCloseQrModal));
    if (btnOpenQrContact) btnOpenQrContact.addEventListener('click', () => openModal(qrModal, btnOpenQrContact, btnCloseQrModal));
    if (btnCloseQrModal) btnCloseQrModal.addEventListener('click', () => closeModal(qrModal));
    if (qrModal) {
      qrModal.addEventListener('click', (e) => {
        if (e.target === qrModal) closeModal(qrModal);
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeModal(caseModal);
        closeModal(qrModal);
        toggleMobileMenu(false);
      }
    });

    if (btnSaveContact) btnSaveContact.addEventListener('click', downloadVCard);
    if (btnCopyLink) btnCopyLink.addEventListener('click', copyPageLink);
    if (btnCopyLinkModal) btnCopyLinkModal.addEventListener('click', copyPageLink);

    if (window.matchMedia) {
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem('ro_theme')) applyTheme(e.matches ? 'dark' : 'light', false);
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
