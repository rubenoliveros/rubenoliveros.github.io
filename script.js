/**
 * RUBÉN OLIVEROS - PERSONAL CONSULTING LANDING & DIGITAL QR CARD
 * Optimized for Conversion: WhatsApp Primary CTAs, vCard 3.0 Generation,
 * Bilingual Engine (ES/EN), Theme Switching, Clipboard & Web Share.
 */

(function () {
  'use strict';

  // --- Contact Data Specification ---
  const CONTACT_DATA = {
    firstName: 'Rubén',
    lastName: 'Oliveros',
    title: 'Consultor Senior en Automatización, RPA & AI | AI Engineering Leader',
    titleEn: 'Senior Automation, RPA & AI Consultant | AI Engineering Leader',
    org: 'Consultoría Independiente / AI & Automation',
    orgEn: 'Independent Consulting / AI & Automation',
    phone: '+573022317262',
    email: 'rubenoliveros@gmail.com',
    url: 'https://rubenoliveros.github.io/',
    linkedIn: 'https://www.linkedin.com/in/rubenoliveros',
    github: 'https://github.com/rubenoliveros',
    city: 'Medellín',
    state: 'Antioquia',
    country: 'Colombia',
    noteEs: 'Automatizo operaciones con IA, RPA y APIs. Consultor independiente en UiPath, Power Automate, Python y sistemas agentic.',
    noteEn: 'Automating enterprise operations with AI, RPA, and APIs. Independent consultant in UiPath, Power Automate, Python, and agentic AI.'
  };

  // --- Bilingual Dictionary (ES / EN) ---
  const TRANSLATIONS = {
    es: {
      location: 'Medellín, Colombia',
      statusBadge: 'Disponible para proyectos & consultoría',
      profileRole: 'Consultor Senior en Automatización, RPA & AI | AI Engineering Leader',
      heroHeadline: 'Automatizo operaciones con IA, RPA y APIs.',
      heroSubtitle: 'Ayudo a empresas a reducir trabajo manual, conectar sistemas y escalar con soluciones inteligentes.',
      heroPrimaryCta: 'Hablemos de tu proyecto',
      heroSecondaryCta: 'Ver servicios y resultados ↓',
      heroQuickVcard: 'Guardar contacto (.vcf)',
      trust1: 'de ingeniería',
      trust2: 'en producción',
      trust3: 'Global Remote',
      outcomesHeader: 'Problemas que Resuelvo',
      outcome1Title: 'Ahorro masivo de tiempo operativo',
      outcome1Desc: 'Elimino cientos de horas mensuales perdidas en tareas manuales repetitivas, digitación y conciliación de reportes.',
      outcome2Title: 'Sistemas conectados sin fricción',
      outcome2Desc: 'Conecto ERPs legados (SAP, Oracle) con bases de datos y la nube, erradicando silos de información y errores de traspaso.',
      outcome3Title: 'Escalar operaciones con inteligencia',
      outcome3Desc: 'Permito procesar mayor volumen transaccional con máxima confiabilidad sin necesidad de inflar costos de nómina.',
      servicesHeader: 'Servicios Especializados',
      svc1Title: 'Automatización de Procesos (RPA)',
      svc1Desc: 'Robots de software (UiPath / Power Automate) para operaciones de alto volumen transaccional, eliminando tareas manuales repetitivas y garantizando cero tiempo de inactividad.',
      svc2Title: 'Integración de APIs & Workflows de Datos',
      svc2Desc: 'Arquitectura de microservicios en Python y pipelines automatizados que sincronizan sistemas corporativos en tiempo real, reduciendo tiempos de proceso de minutos a segundos.',
      svc3Title: 'AI Agents & Sistemas Agentic',
      svc3Desc: 'Diseño y despliegue de agentes inteligentes y flujos con LLMs para toma de decisiones asistida, análisis profundo y automatización con supervisión humana orientada a ROI medible.',
      credentialsHeader: 'Experiencia & Autoridad',
      stat1: 'Años de rigor en ingeniería y sistemas complejos',
      stat2: 'Automatizaciones críticas estabilizadas en producción',
      stat3: 'Reducción de tiempos en pipelines de datos financieros',
      stat4: 'Liderazgo técnico: desde la arquitectura hasta el negocio',
      bannerTitle: '¿Tienes un proceso en tu empresa que consume demasiado tiempo o genera errores?',
      bannerSubtitle: 'Conversemos 15 minutos sin compromiso. Evaluemos tu caso y determinemos si tiene sentido automatizarlo.',
      bannerCtaText: 'Escríbeme por WhatsApp',
      qrBadge: 'Tarjeta de Presentación Virtual',
      qrTitle: 'Escanea y Guarda mi Contacto',
      qrInstruction: 'Apunta la cámara de tu móvil para guardar mis datos en tu agenda o compartir mi tarjeta en eventos y reuniones.',
      btnSaveContact: 'Guardar Contacto en el Teléfono (.vcf)',
      copyPill: 'Copiar enlace',
      footerTagline: 'Automatización & AI Engineering',
      toastCopied: '¡Enlace copiado al portapapeles!',
      shareTitle: 'Rubén Oliveros | Automatizo operaciones con IA, RPA y APIs',
      shareText: 'Tarjeta digital y servicios de consultoría de Rubén Oliveros'
    },
    en: {
      location: 'Medellin, Colombia',
      statusBadge: 'Available for projects & consulting',
      profileRole: 'Senior Automation, RPA & AI Consultant | AI Engineering Leader',
      heroHeadline: 'Automating operations with AI, RPA, and APIs.',
      heroSubtitle: 'Helping companies eliminate manual work, connect systems, and scale with intelligent automation.',
      heroPrimaryCta: "Let's discuss your project",
      heroSecondaryCta: 'Explore services & results ↓',
      heroQuickVcard: 'Save contact (.vcf)',
      trust1: 'engineering track record',
      trust2: 'in production',
      trust3: 'Global Remote',
      outcomesHeader: 'Problems I Solve',
      outcome1Title: 'Massive operational time savings',
      outcome1Desc: 'Eliminate hundreds of monthly hours wasted on repetitive manual work, data entry, and report reconciliations.',
      outcome2Title: 'Seamlessly connected systems',
      outcome2Desc: 'Bridge legacy ERPs (SAP, Oracle) with cloud data pipelines, eliminating information silos and transcription errors.',
      outcome3Title: 'Scale operations intelligently',
      outcome3Desc: 'Process higher transactional volume with maximum reliability without linearly inflating payroll costs.',
      servicesHeader: 'Specialized Services',
      svc1Title: 'Robotic Process Automation (RPA)',
      svc1Desc: 'Enterprise software robots (UiPath / Power Automate) for high-volume operations, eliminating repetitive manual work with zero downtime.',
      svc2Title: 'API Integrations & Data Workflows',
      svc2Desc: 'Python microservices and automated pipelines synchronizing corporate systems in real-time, slashing processing times from minutes to seconds.',
      svc3Title: 'AI Agents & Agentic Systems',
      svc3Desc: 'Design and deployment of autonomous agent workflows and LLMs for decision support, deep analysis, and human-in-the-loop automation with measurable ROI.',
      credentialsHeader: 'Track Record & Authority',
      stat1: 'Years solving friction across complex operations and software',
      stat2: 'Critical automations stabilized under rigorous production SLAs',
      stat3: 'Processing time reduction achieved in critical financial pipelines',
      stat4: 'End-to-End leadership: from architecture to executive business impact',
      bannerTitle: 'Do you have a process consuming too much time or causing operational errors?',
      bannerSubtitle: "Let's talk for 15 minutes with no obligation. We'll evaluate your workflow and see if automation makes sense.",
      bannerCtaText: 'Chat on WhatsApp',
      qrBadge: 'Virtual Business Card',
      qrTitle: 'Scan to Save My Contact',
      qrInstruction: 'Point your phone camera to save my contact details to your address book or share this card during events.',
      btnSaveContact: 'Save Contact to Phone (.vcf)',
      copyPill: 'Copy link',
      footerTagline: 'Automation & AI Engineering',
      toastCopied: 'Link copied to clipboard!',
      shareTitle: 'Rubén Oliveros | Operations Automation with AI, RPA & APIs',
      shareText: 'Digital business card and consulting services of Rubén Oliveros'
    }
  };

  // State
  let currentLang = localStorage.getItem('ro_lang') || 'es';
  let currentTheme = localStorage.getItem('ro_theme') || 
    (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

  // DOM Elements
  const htmlRoot = document.documentElement;
  const metaThemeColor = document.getElementById('metaThemeColor');
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const btnLangEs = document.getElementById('btnLangEs');
  const btnLangEn = document.getElementById('btnLangEn');
  const btnSaveContact = document.getElementById('btnSaveContact');
  const btnQuickVcard = document.getElementById('btnQuickVcard');
  const btnCopyLink = document.getElementById('btnCopyLink');
  const toastBox = document.getElementById('toastBox');
  const toastMessage = document.getElementById('toastMessage');

  // Dynamic URL
  const currentUrl = (window.location.protocol.startsWith('http') && window.location.hostname !== 'localhost') 
    ? window.location.href.split('?')[0].replace(/\/$/, '') + '/' 
    : 'https://rubenoliveros.github.io/';

  // --- Initialize Application ---
  function init() {
    applyTheme(currentTheme, false);
    applyLanguage(currentLang);
    setupEventListeners();
  }

  // --- Theme Management ---
  function applyTheme(theme, save = true) {
    currentTheme = theme;
    htmlRoot.setAttribute('data-theme', theme);
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', theme === 'dark' ? '#090d16' : '#2563eb');
    }
    if (save) {
      localStorage.setItem('ro_theme', theme);
    }
  }

  function toggleTheme() {
    const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme, true);
  }

  // --- Language Management ---
  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('ro_lang', lang);
    htmlRoot.setAttribute('lang', lang);

    if (lang === 'en') {
      btnLangEn.classList.add('active');
      btnLangEs.classList.remove('active');
    } else {
      btnLangEs.classList.add('active');
      btnLangEn.classList.remove('active');
    }

    const dict = TRANSLATIONS[lang] || TRANSLATIONS.es;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    // Update document title
    if (lang === 'en') {
      document.title = 'Rubén Oliveros | Automating Operations with AI, RPA & APIs';
    } else {
      document.title = 'Rubén Oliveros | Consultor en Automatización, RPA & AI | AI Engineering Leader';
    }
  }

  // --- vCard 3.0 Generation & Download ---
  function generateVCardString() {
    const isEn = currentLang === 'en';
    const note = isEn ? CONTACT_DATA.noteEn : CONTACT_DATA.noteEs;
    const title = isEn ? CONTACT_DATA.titleEn : CONTACT_DATA.title;
    const org = isEn ? CONTACT_DATA.orgEn : CONTACT_DATA.org;

    return [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `N:${CONTACT_DATA.lastName};${CONTACT_DATA.firstName};;;`,
      `FN:${CONTACT_DATA.firstName} ${CONTACT_DATA.lastName}`,
      `ORG:${org}`,
      `TITLE:${title}`,
      `TEL;TYPE=CELL,VOICE:${CONTACT_DATA.phone}`,
      `EMAIL;TYPE=WORK,INTERNET:${CONTACT_DATA.email}`,
      `URL;TYPE=WORK:${currentUrl}`,
      `URL;TYPE=LINKEDIN:${CONTACT_DATA.linkedIn}`,
      `ADR;TYPE=WORK:;;${CONTACT_DATA.city};${CONTACT_DATA.state};;${CONTACT_DATA.country}`,
      `NOTE:${note}`,
      'END:VCARD'
    ].join('\r\n');
  }

  function downloadVCard() {
    const vcardContent = generateVCardString();
    const blob = new Blob([vcardContent], { type: 'text/vcard;charset=utf-8;' });
    const filename = `Ruben-Oliveros-Contacto.vcf`;

    if (navigator.msSaveBlob) {
      navigator.msSaveBlob(blob, filename);
    } else {
      const link = document.createElement('a');
      const url = URL.createObjectURL(blob);
      link.href = url;
      link.setAttribute('download', filename);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    showToast(currentLang === 'en' ? 'Contact card downloaded!' : '¡Tarjeta de contacto guardada!');
  }

  // --- Toast Feedback ---
  let toastTimer = null;
  function showToast(msg) {
    if (!toastBox) return;
    toastMessage.textContent = msg;
    toastBox.classList.add('active');

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastBox.classList.remove('active');
    }, 2800);
  }

  // --- Copy Page Link ---
  async function copyPageLink() {
    const targetUrl = (window.location.protocol.startsWith('http') && window.location.hostname !== 'localhost') 
      ? window.location.href 
      : 'https://rubenoliveros.github.io/';

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(targetUrl);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = targetUrl;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }

      const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.es;
      showToast(dict.toastCopied);
    } catch (err) {
      showToast('URL: ' + targetUrl);
    }
  }

  // --- Event Listeners Setup ---
  function setupEventListeners() {
    if (themeToggleBtn) {
      themeToggleBtn.addEventListener('click', toggleTheme);
    }

    if (btnLangEs) {
      btnLangEs.addEventListener('click', () => applyLanguage('es'));
    }
    if (btnLangEn) {
      btnLangEn.addEventListener('click', () => applyLanguage('en'));
    }

    if (btnSaveContact) {
      btnSaveContact.addEventListener('click', downloadVCard);
    }
    if (btnQuickVcard) {
      btnQuickVcard.addEventListener('click', downloadVCard);
    }

    if (btnCopyLink) {
      btnCopyLink.addEventListener('click', copyPageLink);
    }

    if (window.matchMedia) {
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
        if (!localStorage.getItem('ro_theme')) {
          applyTheme(e.matches ? 'dark' : 'light', false);
        }
      });
    }
  }

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
