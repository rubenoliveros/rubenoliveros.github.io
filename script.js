/**
 * RUBÉN OLIVEROS - PERSONAL LANDING & DIGITAL QR CARD
 * Interactive Features: vCard Generation, Bilingual Switcher,
 * Theme Management, Clipboard Copy, Web Share.
 */

(function () {
  'use strict';

  // --- Contact Data Specification ---
  const CONTACT_DATA = {
    firstName: 'Rubén',
    lastName: 'Oliveros',
    title: 'Consultor en Automatización, RPA & AI | AI Engineering Leader',
    titleEn: 'Automation, RPA & AI Consultant | AI Engineering Leader',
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
    noteEs: 'Consultor independiente en automatización de procesos, RPA (UiPath, Power Automate), integraciones API, Python y sistemas agentic con IA.',
    noteEn: 'Independent consultant in enterprise automation, RPA (UiPath, Power Automate), API integrations, Python, and agentic AI systems.'
  };

  // --- Bilingual Dictionary (ES / EN) ---
  const TRANSLATIONS = {
    es: {
      location: 'Medellín, Colombia',
      statusBadge: 'Disponible para consultoría & proyectos',
      profileRole: 'Consultor en Automatización, RPA & AI | AI Engineering Leader',
      valueHeadline: 'Automatización, IA y APIs para operaciones reales',
      valueSubtitle: 'Consultoría independiente para empresas que quieren automatizar mejor, eliminar errores operativos y escalar con inteligencia.',
      btnSaveContact: 'Guardar Contacto (.vcf)',
      btnWhatsApp: 'WhatsApp',
      btnLinkedIn: 'LinkedIn',
      btnEmail: 'Email',
      copyPill: 'Copiar',
      toastCopied: '¡Enlace copiado al portapapeles!',
      servicesHeader: 'Qué Hago',
      svc1Title: 'Automatización de Procesos (RPA)',
      svc1Desc: 'Arquitectura, desarrollo y estabilización de robots de software (UiPath, Power Automate) para operaciones de alto volumen y cero margen de error.',
      svc2Title: 'Integraciones API & Workflows',
      svc2Desc: 'Conexión fluida entre sistemas legados (SAP, ERPs corporativos) y arquitecturas modernas en la nube mediante Python, microservicios y pipelines de datos de alto rendimiento.',
      svc3Title: 'AI Agents & Sistemas Agentic',
      svc3Desc: 'Diseño y despliegue de soluciones con agentes autónomos, modelos LLM y flujos de decisión con supervisión humana, orientados a ROI y velocidad del negocio.',
      credentialsHeader: 'Experiencia & Impacto',
      stat1: 'Años resolviendo fricción en operaciones e ingeniería',
      stat2: 'Automatizaciones críticas estabilizadas en producción',
      stat3: 'Reducción en tiempos de procesamiento de datos contables',
      stat4: 'Liderazgo técnico: desde la arquitectura hasta el negocio',
      qrBadge: 'Networking Instantáneo',
      qrTitle: 'Escanea y Guarda mi Contacto',
      qrInstruction: 'Apunta la cámara de tu móvil para abrir esta tarjeta y sincronizar mis datos de contacto directamente en tu agenda.',
      btnDownloadQr: 'Descargar QR',
      btnShare: 'Compartir',
      footerVcf: 'vCard',
      shareTitle: 'Rubén Oliveros | Consultor en Automatización & AI',
      shareText: 'Tarjeta digital y perfil profesional de Rubén Oliveros'
    },
    en: {
      location: 'Medellin, Colombia',
      statusBadge: 'Available for consulting & projects',
      profileRole: 'Automation, RPA & AI Consultant | AI Engineering Leader',
      valueHeadline: 'Automation, AI, and APIs for Real Operations',
      valueSubtitle: 'Independent consulting for enterprises aiming to automate better, eliminate operational friction, and scale with intelligence.',
      btnSaveContact: 'Save Contact (.vcf)',
      btnWhatsApp: 'WhatsApp',
      btnLinkedIn: 'LinkedIn',
      btnEmail: 'Email',
      copyPill: 'Copy',
      toastCopied: 'Link copied to clipboard!',
      servicesHeader: 'What I Do',
      svc1Title: 'Robotic Process Automation (RPA)',
      svc1Desc: 'Architecture, engineering, and stabilization of enterprise software robots (UiPath, Power Automate) for mission-critical operations with zero margin for error.',
      svc2Title: 'API Integrations & Data Workflows',
      svc2Desc: 'Seamless bridges between legacy systems (SAP, corporate ERPs) and modern cloud architectures using Python, microservices, and ultra-fast data pipelines.',
      svc3Title: 'AI Agents & Agentic Systems',
      svc3Desc: 'Design and deployment of autonomous agent workflows, LLMs, and human-in-the-loop decision systems focused on ROI and business velocity.',
      credentialsHeader: 'Track Record & Impact',
      stat1: 'Years solving friction across complex operations and tech',
      stat2: 'Production automations stabilized under rigorous SLAs',
      stat3: 'Cycle time reduction achieved in critical financial pipelines',
      stat4: 'End-to-End leadership: from code architecture to executive ROI',
      qrBadge: 'Instant Networking',
      qrTitle: 'Scan to Save My Contact',
      qrInstruction: 'Point your phone camera to view this digital card and save my contact details directly to your address book.',
      btnDownloadQr: 'Download QR',
      btnShare: 'Share',
      footerVcf: 'vCard',
      shareTitle: 'Rubén Oliveros | Automation & AI Consultant',
      shareText: 'Digital business card and professional profile of Rubén Oliveros'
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
  const btnCopyLink = document.getElementById('btnCopyLink');
  const btnShareProfile = document.getElementById('btnShareProfile');
  const toastBox = document.getElementById('toastBox');
  const toastMessage = document.getElementById('toastMessage');

  // --- Dynamic URL Detection ---
  const currentUrl = (window.location.protocol.startsWith('http') && window.location.hostname !== 'localhost') 
    ? window.location.href.split('?')[0].replace(/\/$/, '') + '/' 
    : 'https://rubenoliveros.github.io/';

  // --- Initialize Application ---
  function init() {
    applyTheme(currentTheme, false);
    applyLanguage(currentLang);
    setupEventListeners();
    updateDisplayUrl();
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
      document.title = 'Rubén Oliveros | Automation, RPA & AI Consultant | AI Engineering Leader';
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
    
    // Create direct anchor download
    const link = document.createElement('a');
    const filename = `Ruben-Oliveros-Contacto.vcf`;

    if (navigator.msSaveBlob) {
      navigator.msSaveBlob(blob, filename);
    } else {
      const url = URL.createObjectURL(blob);
      link.href = url;
      link.setAttribute('download', filename);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    showToast(currentLang === 'en' ? 'Contact card downloaded!' : '¡Tarjeta de contacto descargada!');
  }

  // --- Display URL sync ---
  function updateDisplayUrl() {
    const displayEl = document.querySelector('[data-i18n="copyLinkText"]');
    if (displayEl) {
      try {
        const host = window.location.hostname;
        if (host && host !== 'localhost' && host !== '127.0.0.1') {
          displayEl.textContent = host + (window.location.pathname !== '/' ? window.location.pathname : '');
        }
      } catch (e) {
        // Fallback default text
      }
    }
  }

  // --- Copy Link & Feedback Toast ---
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

  async function copyPageLink() {
    const targetUrl = (window.location.protocol.startsWith('http') && window.location.hostname !== 'localhost') 
      ? window.location.href 
      : 'https://rubenoliveros.github.io/';

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(targetUrl);
      } else {
        // Fallback for older browsers / insecure context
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
      console.error('Error al copiar al portapapeles:', err);
      showToast(currentLang === 'en' ? 'URL: ' + targetUrl : 'Enlace: ' + targetUrl);
    }
  }

  // --- Native Web Share API ---
  async function shareProfile() {
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.es;
    const shareData = {
      title: dict.shareTitle,
      text: dict.shareText,
      url: currentUrl
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        if (err.name !== 'AbortError') {
          copyPageLink();
        }
      }
    } else {
      // Fallback: Copy link
      copyPageLink();
    }
  }

  // --- Event Listeners Setup ---
  function setupEventListeners() {
    // Theme Switch
    if (themeToggleBtn) {
      themeToggleBtn.addEventListener('click', toggleTheme);
    }

    // Language buttons
    if (btnLangEs) {
      btnLangEs.addEventListener('click', () => applyLanguage('es'));
    }
    if (btnLangEn) {
      btnLangEn.addEventListener('click', () => applyLanguage('en'));
    }

    // Contact save button
    if (btnSaveContact) {
      btnSaveContact.addEventListener('click', downloadVCard);
    }

    // Copy link action
    if (btnCopyLink) {
      btnCopyLink.addEventListener('click', copyPageLink);
      btnCopyLink.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          copyPageLink();
        }
      });
    }

    // Share button
    if (btnShareProfile) {
      btnShareProfile.addEventListener('click', shareProfile);
    }

    // Listen for OS theme preference changes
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
