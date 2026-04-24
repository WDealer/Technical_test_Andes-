# Reporte de Bugs — Portal Público MiPlanilla

**[🇪🇸 Español](#español) | [🇬🇧 English](#english)**

---

## Español

---

## BUG-001

| Campo | Detalle |
|-------|---------|
| **Título** | JavaScript exceptions - Todas las páginas web lanzan múltiples excepciones de JavaScript no capturadas al cargar |
| **Reportado por** | Jhon Alejandro Sanchez Sanabria |
| **Fecha** | 2025-04-23 |
| **Entorno** | Chrome 124 · Windows 11 · Producción |
| **Páginas afectadas** | `https://empresas.miplanilla.com/PublicoEmpresas/Publico/IndexEmpresas` · `https://independientes2.miplanilla.com/PublicoIndependientes/Publico/IndexIndependientes` |
| **Severidad** | Media |
| **Prioridad** | Baja |
| **Estado** | Abierto |

---

### Descripción

Al visitar cualquiera de las páginas web utilizadas, las páginas lanzan múltiples excepciones de JavaScript no capturadas inmediatamente al cargar. Estos errores se originan en el propio código de la aplicación y ocurren antes de cualquier interacción del usuario. Como resultado, uno o más componentes de la interfaz pueden fallar silenciosamente en su inicialización, aunque la página aparezca visualmente completa para el usuario.

Esto ocurre en **todos** los portales públicos:
- `empresas.miplanilla.com`
- `independientes2.miplanilla.com`

---

### Pasos para Reproducir

1. Abrir las herramientas de desarrollo de Chrome (F12) e ir a la pestaña **Consola**.
2. Navegar a cualquiera de las URLs afectadas.
3. Observar la consola inmediatamente al cargar la página — no se requiere ninguna interacción.

---

### Resultado Esperado

La página carga sin errores de JavaScript en la consola. Todos los componentes de la interfaz se inicializan correctamente.

---

### Resultado Obtenido

El navegador muestra múltiples errores de JavaScript no capturados al cargar. Los errores se originan en el propio código de la aplicación, no de extensiones del navegador ni scripts de terceros.

---

### Evidencia

Detectado y confirmado durante la ejecución automatizada de pruebas con Cypress (`TC-02`). El runner falló en las verificaciones del título del portal debido a esta excepción que se lanzaba antes de que pudieran ejecutarse las aserciones. El error fue luego reproducido manualmente inspeccionando la consola del navegador al cargar la página en ambos portales afectados.

La suite de automatización suprime todas las excepciones de la aplicación no capturadas de forma global en `cypress/support/e2e.js` para que las pruebas puedan continuar más allá de estos errores y validar la funcionalidad real. Sin este manejador, todas las pruebas del portal fallarían al cargar antes de alcanzar cualquier aserción.

---

## BUG-002

| Campo | Detalle |
|-------|---------|
| **Título** | Formatting - El span del mensaje de error en la calculadora contiene saltos de línea inesperados en el contenido de texto del DOM |
| **Reportado por** | Jhon Alejandro Sanchez Sanabria |
| **Fecha** | 2026-04-24 |
| **Entorno** | Chrome 124 · Windows 11 · Producción |
| **Páginas afectadas** | `https://corporativo.compensar.com/afiliaciones/calculadora-aportes` |
| **Severidad** | Baja |
| **Prioridad** | Baja |
| **Estado** | Abierto |

---

### Descripción

Al enviar el formulario de la calculadora sin ningún campo completado, la página muestra un mensaje de error dentro de `#myModal` mediante el elemento `#requiredMsg > span`. El mensaje se renderiza correctamente en el navegador y es completamente legible para el usuario, pero el contenido de texto sin procesar del DOM del span contiene un carácter de salto de línea y espacios en blanco al inicio en medio del texto.

**Texto visual (lo que ve el usuario):**
```
Señor usuario, recuerde que para realizar la simulación de sus aportes debe llenar todos los campos del formulario
```

**Contenido de texto real del DOM (en bruto):**
```
Señor usuario, recuerde que para realizar la simulación de sus aportes debe llenar todos\n                            los campos del formulario
```

El `\n` y los espacios que siguen son causados por el formato del HTML fuente escrito en múltiples líneas dentro de la etiqueta `<span>`. El navegador colapsa este espacio en blanco visualmente al renderizar, pero el valor subyacente de `textContent` conserva los caracteres en bruto.

---

### Pasos para Reproducir

1. Navegar a `https://corporativo.compensar.com/afiliaciones/calculadora-aportes`.
2. Sin completar ningún campo, hacer clic en el botón **Calcular**.
3. Cuando aparezca el modal, inspeccionar `#requiredMsg > span` en las DevTools.
4. En la consola, ejecutar: `document.querySelector('#requiredMsg > span').textContent`
5. Observar el texto en bruto — contiene `\n` y espacios en medio de la oración.

---

### Resultado Esperado

El `textContent` de `#requiredMsg > span` es una cadena limpia de una sola línea sin saltos de línea ni espacios en blanco adicionales.

---

### Resultado Obtenido

El `textContent` incluye un salto de línea en bruto seguido de espacios en medio del mensaje:

```
"...debe llenar todos\n                            los campos del formulario"
```

---

## English

---

# Bug Report — MiPlanilla Public Portal

---

## BUG-001

| Field | Detail |
|-------|--------|
| **Title** | JavaScript exceptions - All Web Pages throw multiple uncaught JavaScript exceptions on page load |
| **Reported By** | Jhon Alejandro Sanchez Sanabria |
| **Date** | 2025-04-23 |
| **Environment** | Chrome 124 · Windows 11 · Production |
| **Affected Pages** | `https://empresas.miplanilla.com/PublicoEmpresas/Publico/IndexEmpresas` · `https://independientes2.miplanilla.com/PublicoIndependientes/Publico/IndexIndependientes` |
| **Severity** | Medium |
| **Priority** | Low |
| **Status** | Open |

---

### Description

When visiting any of the used web pages, the pages throw multiple uncaught JavaScript runtime exceptions immediately on load. These errors originate from the application's own code and occur before any user interaction. As a result, one or more UI components may silently fail to initialize, even though the page appears visually complete to the user.

This occurs on **all** public portals:
- `empresas.miplanilla.com`
- `independientes2.miplanilla.com`

---

### Steps to Reproduce

1. Open Chrome DevTools (F12) and go to the **Console** tab.
2. Navigate to either of the affected URLs.
3. Observe the console immediately on page load — no interaction required.

---

### Expected Result

The page loads with no JavaScript errors in the console. All UI components initialize correctly.

---

### Actual Result

The browser console displays multiple uncaught JavaScript errors on load. The errors originate from the application's own code, not from browser extensions or third-party scripts.

---

### Evidence

Detected and confirmed during automated test execution with Cypress (`TC-02`). The test runner failed on the portal title checks due to this exception being thrown before assertions could run. The error was then reproduced manually by inspecting the browser console on page load on both affected portals.

The automation suite suppresses all uncaught application exceptions globally in `cypress/support/e2e.js` so that tests can continue past these errors and validate the actual functionality. Without this handler, every portal test would fail at load time before any assertion is reached.

---

## BUG-002

| Field | Detail |
|-------|--------|
| **Title** | Formatting - Error message span on the calculadora page contains an unexpected newline and whitespace in its DOM text content |
| **Reported By** | Jhon Alejandro Sanchez Sanabria |
| **Date** | 2026-04-24 |
| **Environment** | Chrome 124 · Windows 11 · Production |
| **Affected Pages** | `https://corporativo.compensar.com/afiliaciones/calculadora-aportes` |
| **Severity** | Low |
| **Priority** | Low |
| **Status** | Open |

---

### Description

When submitting the calculator form with no fields filled, the page shows an error message inside `#myModal` via the element `#requiredMsg > span`. The message renders correctly in the browser and is fully readable to the user, but the raw DOM text content of the span contains an embedded newline character and leading whitespace in the middle of the string.

**Visual text (what the user sees):**
```
Señor usuario, recuerde que para realizar la simulación de sus aportes debe llenar todos los campos del formulario
```

**Actual DOM text content (raw):**
```
Señor usuario, recuerde que para realizar la simulación de sus aportes debe llenar todos\n                            los campos del formulario
```

The `\n` and trailing spaces are caused by the HTML source being formatted across multiple lines inside the `<span>` tag. The browser collapses this whitespace visually when rendering, but the underlying `textContent` value retains the raw characters.

---

### Steps to Reproduce

1. Navigate to `https://corporativo.compensar.com/afiliaciones/calculadora-aportes`.
2. Without filling any field, click the **Calcular** button.
3. When the modal appears, inspect `#requiredMsg > span` in DevTools.
4. In the console, run: `document.querySelector('#requiredMsg > span').textContent`
5. Observe the raw string — it contains `\n` and spaces mid-sentence.

---

### Expected Result

The `textContent` of `#requiredMsg > span` is a clean, single-line string with no embedded newlines or extra whitespace.

---

### Result Obtained

The `textContent` includes a raw newline followed by spaces in the middle of the message:

```
"...debe llenar todos\n                            los campos del formulario"
```

---
