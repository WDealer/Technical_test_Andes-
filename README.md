<div align="center">

# QA Automation — Prueba Técnica / Technical Test

### MiPlanilla Public Portal · End-to-End Test Suite

[![Cypress](https://img.shields.io/badge/Cypress-17202C?style=for-the-badge&logo=cypress&logoColor=white)](https://www.cypress.io/)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)

**[🇪🇸 Español](#español) | [🇬🇧 English](#english)**

</div>

---

## Español

> Suite de pruebas end-to-end para el portal público **MiPlanilla**, construida con **Cypress (JavaScript)** — cubriendo smoke checks, test funcionales, negativos y de usabilidad.

### Tabla de Contenidos

- [Sobre el Proyecto](#sobre-el-proyecto)
- [Parte 1 - Exploración y diseño de pruebas](#parte-1---exploración-y-diseño-de-pruebas)
- [Estrategia de Pruebas](#estrategia-de-pruebas)
- [Parte 2 - Documentación de bugs reales](#parte-2---documentación-de-bugs-reales)
- [Parte 4 - Uso de IA](#parte-4---uso-de-ia)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Configuración](#configuración)
- [Ejecutar las Pruebas](#ejecutar-las-pruebas)

---

### Sobre el Proyecto

Este repositorio es la entrega de una **Prueba Técnica de Automatización QA**. El objetivo fue seleccionar un portal colombiano público, diseñar un conjunto de casos de prueba significativos, automatizarlos con Cypress, documentar los bugs encontrados durante la exploración y reflexionar sobre el rol de la IA en el proceso de QA.

---

### Parte 1 - Exploración y diseño de pruebas

**Portal seleccionado:** [MiPlanilla](https://www.miplanilla.com)

**¿Por qué MiPlanilla?**
- Portal público — no requiere autenticación para ninguno de los flujos probados
- Contiene un formulario de cálculo real con múltiples pasos, revelación progresiva y validación del lado del cliente
- La navegación abarca múltiples subdominios, lo que lo convierte en un candidato ideal para cobertura de automatización multi-origen

**Funcionalidad Seleccionada - Calculadora de Aportes**

> *"Esta calculadora le permitirá como empleador o trabajador independiente, conocer el valor aproximado de los aportes a la seguridad social establecidos por la ley. Para más información lo invitamos a ingresar a miplanilla.com y realizar la liquidación de sus aportes."*

El flujo completo bajo prueba abarca cuatro páginas en tres dominios:

| Paso | Página | URL |
|------|--------|-----|
| 1 | Portal principal — selección de tipo de usuario | `www.miplanilla.com/PublicoEmpresas/` |
| 2 | Portal Independientes | `independientes2.miplanilla.com/.../IndexIndependientes` |
| 3 | Punto de entrada de la calculadora | `corporativo.compensar.com/afiliaciones/calculadora-aportes` |
| 4 | Resultado de la calculadora | misma página — modal de resultado tras el envío del formulario |

Esta funcionalidad fue elegida porque cubre los patrones más comunes en QA: navegación multi-página, transiciones entre subdominios, manejo de popups, revelación progresiva de formularios, validación del lado del cliente y verificación de modales de resultado.

---

### Estrategia de Pruebas

Se diseñaron cinco casos de prueba para cubrir las categorías requeridas:

| ID | Tipo | Nombre | Descripción |
|----|------|--------|-------------|
| TC-01 | Smoke | Carga de Páginas | Verificar que las cuatro páginas del flujo cargan con título y footer visible |
| TC-02 | Funcional | Navegación por Tipo de Usuario | Verificar que ambos botones de tipo de usuario son visibles y navegan al portal correcto |
| TC-03 | Funcional | Flujo Completo del Formulario | Flujo de 9 pasos desde la página principal hasta la calculadora — seleccionando todos los dropdowns, ingresando salario y verificando que aparece el modal de resultados |
| TC-04 | Negativo | Formulario Inválido | Enviar la calculadora sin campos y verificar el modal de error y los tres mensajes de error en línea |
| TC-05 | Usabilidad / Visual | Verificaciones Visuales e Interacción | Verificar la revelación progresiva del dropdown ARL, sanitización del campo de salario y visibilidad de elementos clave en viewport móvil (375px) |

---

### Parte 2 - Documentación de bugs reales

Se identificaron dos bugs durante las fases de exploración y automatización. Los detalles completos, incluyendo pasos de reproducción, severidad y evidencia, están documentados en:

[docs/bug-report.md](docs/bug-report.md)

**Resumen:**

| ID | Título | Severidad | Estado |
|----|--------|-----------|--------|
| BUG-001 | JavaScript exceptions - Todas las páginas web lanzan múltiples excepciones de JavaScript no capturadas al cargar | Media | Abierto |
| BUG-002 | Formatting - El span del mensaje de error en la calculadora contiene saltos de línea inesperados en el contenido de texto del DOM | Baja | Abierto |

---

### Parte 4 - Uso de IA

**¿Dónde se utilizó la IA en esta prueba?**

La IA fue utilizada para las siguientes tareas:

* **Pre-Setup del proyecto:** Se hizo uso de Claude Code para generar el template para la estructura del proyecto, teniendo en cuenta que este sería presentado en un repositorio de GitHub.
* **Instalación de dependencias:** Se hizo uso de Claude Code para determinar las dependencias necesarias para poder correr este proyecto, a su vez se usó para la instalación de las mismas y generar la documentación necesaria en el README.md.
* **Debugger:** Se hizo uso de Claude Code como debugger para poder identificar errores de código y así mismo poder arreglarlos de ser necesarios.
* **Code Companion:** Se hizo uso de Claude Code como un companion a la hora de crear el código de automatización y así hacer el proceso de desarrollo de los test cases más rápido.
* **Documentación:** Se hizo uso de Claude Code para crear el template de la documentación.

---

**¿Qué hiciste directamente (juicio humano)?**

* **Creación de test cases:** Se hizo una exploración manual sobre la página web para determinar workflows que son comúnmente automatizados, basada en esta exploración se crearon los 5 test cases.
* **Criterio de test cases:** Se determinó cuál sería el criterio de Pass/Fail, qué era considerado esperado y qué no, y a su vez se validó que los test cases tuviesen sentido en un uso normal por parte de un usuario final.
* **Selectores/Items a validar:** Se determinó cuáles serían los items a validar, tales como textos, botones, mensajes de error, footers y URLs esperados.
* **Estructura de código de test cases:** Se determinó que se usarían pruebas lo suficientemente modulares que permitieran hacer código reusable para diferentes casos de prueba y no solo optar por 1 solo test case por cada uno de los scripts creados.
* **Validación de Resultados:** Todos los resultados fueron validados para determinar posibles falsos positivos/negativos que podrían existir durante la ejecución de los test cases.
* **Severidad/prioridad de Bugs:** La severidad y priorización de los bugs fueron determinadas con respecto al contexto y el comportamiento de la página web, se determinó que no eran de mayor impacto ya que visualmente no correspondían un riesgo a la usabilidad de la página.

---

**¿Qué riesgos ves en depender completamente de la IA para QA?**

La IA nos permite generar scripts de pruebas de manera más rápida, pero esta carece de un juicio contextual importante a la hora de implementar estos scripts. La IA es propensa a probar de manera equivocada ya que al carecer de contexto y conocimiento de los requerimientos de un proyecto esta puede asumir cosas erróneas, a su vez la IA puede pasar por alto edge cases que solo un QA podría identificar con base en el contexto y los requerimientos esperados del proyecto.

---

### Estructura del Proyecto

```
Technical_test_Andes-/
│
├── README.md
├── .gitignore
├── docs/
│   └── bug-report.md              # Bugs encontrados durante la exploración (BUG-001, BUG-002)
│
└── cypress/                        # Suite de pruebas Cypress
    ├── package.json
    ├── cypress.config.js
    └── cypress/
        ├── e2e/
        │   ├── tc01_smoke.cy.js
        │   ├── tc02_functional_navigation.cy.js
        │   ├── tc03_functional_form.cy.js
        │   ├── tc04_negative_validation.cy.js
        │   └── tc05_usability_visual.cy.js
        └── support/
            └── e2e.js
```

---

### Configuración

**Requisitos previos**

- [Node.js](https://nodejs.org/) v18 o superior
- npm (incluido con Node.js)

**Instalación**

```bash
# Navegar a la carpeta cypress
cd cypress

# Instalar dependencias
npm install
```

**Configuración adicional**

Los ajustes globales están en [cypress/cypress.config.js](cypress/cypress.config.js). `chromeWebSecurity` está deshabilitado para permitir la navegación entre los múltiples subdominios del portal.

---

### Ejecutar las Pruebas

```bash
cd cypress

# Ejecutar todas las pruebas en modo headless (CI)
npm run test

# Ejecutar todas las pruebas con la interfaz interactiva de Cypress
npm run test:open

# TC-01 — Smoke: carga de páginas
npx cypress run --spec "cypress/e2e/tc01_smoke.cy.js"

# TC-02 — Funcional: navegación por tipo de usuario
npx cypress run --spec "cypress/e2e/tc02_functional_navigation.cy.js"

# TC-03 — Funcional: flujo completo del formulario
npx cypress run --spec "cypress/e2e/tc03_functional_form.cy.js"

# TC-04 — Negativo: validación de formulario inválido
npx cypress run --spec "cypress/e2e/tc04_negative_validation.cy.js"

# TC-05 — Usabilidad / Visual: verificaciones visuales e interacción
npx cypress run --spec "cypress/e2e/tc05_usability_visual.cy.js"

# Ejecutar cualquier prueba con el navegador visible (reemplazar el nombre del archivo)
npx cypress run --spec "cypress/e2e/tc01_smoke.cy.js" --headed --no-exit
```

---

## English

> End-to-end automation suite for the **MiPlanilla** public portal, built with **Cypress (JavaScript)** — covering smoke, functional, negative, and usability test scenarios.

### Table of Contents

- [About the Project](#about-the-project)
- [Part 1 - Exploration and Test Design](#part-1---exploration-and-test-design)
- [Test Strategy](#test-strategy)
- [Part 2 - Real Bug Documentation](#part-2---real-bug-documentation)
- [Part 4 - AI Usage Reflection](#part-4---ai-usage-reflection)
- [Project Structure](#project-structure)
- [Setup](#setup)
- [Running the Tests](#running-the-tests)

---

### About the Project

This repository is the delivery for a **QA Automation Technical Test**. The goal was to select a public Colombian payroll portal, design a set of meaningful test cases, automate them using Cypress, document any bugs found during exploration, and reflect on the role of AI in the QA process.

---

### Part 1 - Exploration and Test Design

**Portal selected:** [MiPlanilla](https://www.miplanilla.com)

**Why MiPlanilla?**
- Public-facing portal — no authentication required for any of the tested flows
- Contains a real multi-step calculation form with progressive disclosure and client-side validation
- Navigation spans multiple subdomains, making it a strong candidate for cross-origin automation coverage

**Selected Functionality - Calculadora de Aportes**

> *"Esta calculadora le permitirá como empleador o trabajador independiente, conocer el valor aproximado de los aportes a la seguridad social establecidos por la ley. Para más información lo invitamos a ingresar a miplanilla.com y realizar la liquidación de sus aportes."*

The full flow under test spans four pages across three domains:

| Step | Page | URL |
|------|------|-----|
| 1 | Main portal — user type selection | `www.miplanilla.com/PublicoEmpresas/` |
| 2 | Independientes portal | `independientes2.miplanilla.com/.../IndexIndependientes` |
| 3 | Calculator entry point | `corporativo.compensar.com/afiliaciones/calculadora-aportes` |
| 4 | Calculator result | same page — result modal rendered after form submission |

This functionality was chosen because it covers the most common real-world QA patterns across a complete user journey: multi-page navigation, cross-subdomain transitions, popup handling, progressive form disclosure, client-side input validation, and modal result verification.

---

### Test Strategy

Five test cases were designed to cover the required categories:

| ID | Type | Name | Description |
|----|------|------|-------------|
| TC-01 | Smoke | All Pages Load | Verify all four pages in the flow load with a title and a visible footer |
| TC-02 | Functional | User Type Navigation | Verify both user type buttons (Empresas / Independientes) are visible on the main page and each navigates to the correct portal |
| TC-03 | Functional | Valid Form Submission Flow | Full 9-step flow from the main page through the Independientes portal to the calculator — selecting all dropdowns, entering salary, and verifying the result modal appears |
| TC-04 | Negative | Invalid Form Input | Submit the calculator with no fields filled and verify both the error modal and the three inline field error messages appear |
| TC-05 | Usability / Visual | Visual and Interaction Checks | Verify the ARL dropdown progressive disclosure (hidden until both dropdowns are selected), salary input sanitization, and key element visibility at mobile viewport (375px) |

---

### Part 2 - Real Bug Documentation

Two bugs were identified during the exploratory and automation phases. Full details including reproduction steps, severity, and evidence are documented in:

[docs/bug-report.md](docs/bug-report.md)

**Summary:**

| ID | Title | Severity | Status |
|----|-------|----------|--------|
| BUG-001 | JavaScript exceptions - All Web Pages throw multiple uncaught JavaScript exceptions on page load | Medium | Open |
| BUG-002 | Formatting - Error message span on the calculadora page contains an unexpected newline and whitespace in its DOM text content | Low | Open |

---

### Part 4 - AI Usage Reflection

**Where was AI used in this test?**

AI was used for the following tasks:

* **Project Pre-Setup:** Claude Code was used to generate the project structure template, considering it would be presented on a GitHub repository.
* **Dependency Installation:** Claude Code was used to determine the necessary dependencies to run this project, assist with their installation, and generate the required documentation in README.md.
* **Debugger:** Claude Code was used as a debugger to identify code errors and fix them when necessary.
* **Code Companion:** Claude Code was used as a companion when writing the automation code, making the test case development process faster.
* **Documentation:** Claude Code was used to create the documentation template.

---

**What did you do directly (human judgment)?**

* **Test case creation:** A manual exploration of the website was conducted to identify workflows commonly automated; based on this, the 5 test cases were created.
* **Test case criteria:** The Pass/Fail criteria was defined, establishing what was considered expected and what was not, and validating that the test cases made sense from a normal end-user perspective.
* **Selectors / Items to validate:** The items to validate were determined, including texts, buttons, error messages, footers, and expected URLs.
* **Test case code structure:** Modular tests were chosen that would allow reusable code across different test cases, rather than a single monolithic script per test.
* **Results validation:** All results were validated to identify possible false positives/negatives during test execution.
* **Bug severity/priority:** Bug severity and prioritization were determined based on the context and behavior of the web page; it was concluded they were not of major impact since they did not visually represent a risk to page usability.

---

**What risks do you see in relying completely on AI for QA?**

AI allows us to generate test scripts faster, but it lacks the important contextual judgment needed when implementing them. AI is prone to testing incorrectly since, without context and knowledge of a project's requirements, it can make erroneous assumptions. Additionally, AI can overlook edge cases that only a QA professional could identify based on context and the project's expected requirements.

---

### Project Structure

```
Technical_test_Andes-/
│
├── README.md
├── .gitignore
├── docs/
│   └── bug-report.md              # Bugs found during exploration (BUG-001, BUG-002)
│
└── cypress/                        # Cypress test suite
    ├── package.json
    ├── cypress.config.js
    └── cypress/
        ├── e2e/
        │   ├── tc01_smoke.cy.js
        │   ├── tc02_functional_navigation.cy.js
        │   ├── tc03_functional_form.cy.js
        │   ├── tc04_negative_validation.cy.js
        │   └── tc05_usability_visual.cy.js
        └── support/
            └── e2e.js
```

---

### Setup

**Prerequisites**

- [Node.js](https://nodejs.org/) v18 or higher
- npm (comes with Node.js)

**Installation**

```bash
# Navigate into the cypress folder
cd cypress

# Install dependencies
npm install
```

**Configuration**

The global settings are in [cypress/cypress.config.js](cypress/cypress.config.js). `chromeWebSecurity` is disabled to allow navigation across the portal's multiple subdomains.

---

### Running the Tests

```bash
cd cypress

# Run all tests headlessly (CI mode)
npm run test

# Run all tests with the Cypress interactive UI
npm run test:open

# TC-01 — Smoke: all pages load
npx cypress run --spec "cypress/e2e/tc01_smoke.cy.js"

# TC-02 — Functional: user type navigation
npx cypress run --spec "cypress/e2e/tc02_functional_navigation.cy.js"

# TC-03 — Functional: valid form submission flow
npx cypress run --spec "cypress/e2e/tc03_functional_form.cy.js"

# TC-04 — Negative: invalid form input
npx cypress run --spec "cypress/e2e/tc04_negative_validation.cy.js"

# TC-05 — Usability / Visual: visual and interaction checks
npx cypress run --spec "cypress/e2e/tc05_usability_visual.cy.js"

# Run any test with a visible browser (replace the file name)
npx cypress run --spec "cypress/e2e/tc01_smoke.cy.js" --headed --no-exit
```

---

<div align="center">

Hecho con enfoque en la calidad · Prueba Técnica QA 2025

</div>
