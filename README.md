# Rubén Oliveros - Tarjeta Digital y Landing Personal

Landing page personal, moderna y limpia, optimizada para dispositivos móviles y diseñada para ser escaneada en eventos, reuniones profesionales, conferencias y perfiles de LinkedIn.

---

## Características Principales

* **Objetivo de los 3 Segundos:** En el primer vistazo en móvil, el visitante identifica de inmediato quién eres, qué haces y cómo contactarte.
* **1-Tap Guardar Contacto (.vcf):** Genera y descarga una tarjeta de contacto profesional (vCard 3.0) que se abre automáticamente en la app de Contactos de iOS y Android.
* **Canales Directos:** Botones táctiles optimizados para WhatsApp (con mensaje preconfigurado), LinkedIn y Email.
* **Código QR Integrado:** Renderizado nítido en SVG y PNG para mostrar en pantalla, descargar o imprimir en credenciales y tarjetas físicas.
* **Bilingüe Instantáneo (ES / EN):** Selector de idioma fluido entre Español nativo e Inglés para networking internacional.
* **Modo Claro / Modo Oscuro:** Transición suave con soporte para preferencia del sistema (`prefers-color-scheme`) y almacenamiento de preferencia.
* **Copia Rápida y Web Share:** Botón de copiar enlace con alerta flotante (*toast*) y soporte para el menú nativo de compartir en celular.
* **Sin Dependencias ni Backend:** 100% estático (HTML5 semántico, CSS Vanilla con diseño de tokens, JavaScript nativo). Máxima velocidad de carga (< 0.5s).

---

## Estructura del Proyecto

```text
c:/Projects/Personal Site/
├── index.html           # Estructura principal y metadatos SEO/Open Graph
├── styles.css           # Sistema de diseño, tokens CSS, modo claro/oscuro y responsive
├── script.js            # Lógica interactiva (vCard, switcher ES/EN, tema, toast, share)
├── ruben-oliveros.vcf   # Archivo vCard estático para descarga directa
├── README.md            # Documentación y guía de despliegue
└── assets/
    ├── ruben-oliveros.png   # Tu foto de perfil profesional (me2.png)
    ├── qr-code.svg          # Código QR vectorial de alta definición
    ├── qr-code.png          # Imagen PNG del QR para compartir o imprimir
    ├── favicon.svg          # Favicon del sitio
    └── avatar-default.svg   # Avatar de respaldo en caso de carga lenta
```

---

## Cómo Publicar en GitHub Pages (2 Pasos Rápidos)

### Opción A: Desde la Terminal con Git

1. Inicializa el repositorio y haz tu commit:
   ```bash
   git init
   git add .
   git commit -m "feat: landing personal y tarjeta QR de Ruben Oliveros"
   ```

2. Vincula tu repositorio remoto en GitHub (reemplaza con tu usuario o repo):
   ```bash
   git branch -M main
   git remote add origin https://github.com/rubenoliveros/rubenoliveros.github.io.git
   git push -u origin main
   ```

3. En GitHub, ve a **Settings > Pages**:
   - En **Source**, selecciona `Deploy from a branch`.
   - En **Branch**, selecciona `main` y la carpeta `/ (root)`.
   - Haz clic en **Save**. ¡Tu sitio estará en vivo en `https://rubenoliveros.github.io` en menos de 1 minuto!

---

## Personalización de Datos

Si en el futuro deseas actualizar tu teléfono, correo o ciudad:
- Modifica los campos en `script.js` dentro del objeto `CONTACT_DATA`.
- Modifica el archivo estático `ruben-oliveros.vcf`.
- Para cambiar la foto, simplemente reemplaza `assets/ruben-oliveros.png` con tu nueva foto.
