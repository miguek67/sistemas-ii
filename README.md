# Sistemas II — Entrenador de Examen (Ingeniería Aeroespacial)

Aplicación web interactiva 100% estática (React + Vite + TypeScript + Tailwind CSS + KaTeX) diseñada para estudiar y entrenar el **Segundo Parcial de Sistemas II** cubriendo los bloques **ATA 24/MEA**, **ATA 28/47/48**, **ATA 27**, **ATA 6X/7X** y **Normativa / V&V**.

---

## Características principales

1. **Dashboard de Progreso (`src/components/dashboard/DashboardView.tsx`)**
   - Seguimiento por bloque ATA, cobertura del banco, tasa de acierto, racha y botón directo **«Repasar solo fallos»**.
   - Persistencia automática en `localStorage` (`sistemas2_progress_v1`) y modo claro/oscuro.

2. **Modo Test con Trampas Reales (`src/components/test/TestModeView.tsx`)**
   - **75 preguntas** de 4 opciones enfocadas en confusiones reales de examen (CSD/IDG/VSCF/VF, ELM→ENM→GCU, AAR vs Jettison, sentido de extensión de spoilers, $\alpha_{\text{shaker}} < \alpha_{\text{pusher}}$, ausencia de *trim-tabs* en irreversibles, AGB vs PGB, avisos ECAM, V&V).
   - Práctica libre con desglose trampa por opción o **Simulacro Cronometrado**.

3. **Taller de Fiabilidad y Actuador EBHA (`src/components/reliability/`)**
   - **Fiabilidad CA vs CC y Fallo Latente**: diagramas de dependencia interactivos serie/paralelo diferenciando Circuito Abierto vs Cortocircuito, calculadora paramétrica en directo con KaTeX ($P_{\text{FL}} = \frac{\lambda T}{2}$) y evaluación automática CS 25.1309 (Limpiaparabrisas, Bucle Doble Fuego CS 25.1203, Respaldo Latente).
   - **Actuador EBHA**: diagrama SVG con 9 zonas clicables, simulación de modo Normal Hidráulico vs Respaldo EHA vs Damping, Árbol de Fallos (FTA puertas AND/OR) y Diagrama de Fiabilidad (RBD).

4. **Esquemas de Arquitectura (`src/components/schematics/`)**
   - **Esquema Unifilar Eléctrico (ATA 24)** con justificación APU/ETOPS y simulación de fallos.
   - **Esquema de Distribución de Combustible (ATA 28)** con nodriza, booster, clapetas, eyectora Venturi y cross-feed.
   - Modo **«Ocultar etiquetas»** para autoevaluación interactiva y guía paso a paso para dibujar en papel.

5. **Banco de Preguntas de Desarrollo (`src/components/development/DevelopmentBankView.tsx`)**
   - **18 cuestiones clásicas** de examen escrito con borrador persistente, respuesta modelo estructurada y checklist de puntos obligatorios.

---

## Instalación y ejecución en local

Requisitos: Node.js 20+ y npm.

```bash
npm install
npm run dev
```

Para generar la build de producción en `dist/`:

```bash
npm run build
npm run preview
```

---

## Cómo ampliar el banco de preguntas

Todos los contenidos están desacoplados en `src/data/`:

- `src/data/tests/ata24Tests.ts` (ATA 24 / MEA)
- `src/data/tests/ata28Tests.ts` (ATA 28 / 47 / 48)
- `src/data/tests/ata27Tests.ts` (ATA 27)
- `src/data/tests/ata6x7xTests.ts` (ATA 6X / 7X)
- `src/data/tests/generalTests.ts` (Normativa, V&V, CS 25.1309)
- `src/data/developmentQuestions.ts` (Preguntas de desarrollo + checklists)
- `src/data/reliabilityExercises.ts` (Ejercicios de fiabilidad CA/CC)
- `src/data/ebhaData.ts` y `src/data/schematicsData.ts` (Componentes interactivos)

Solo añade nuevos objetos respetando las interfaces definidas en `src/types/index.ts`.

---

## Despliegue en GitHub Pages o Vercel

### Opción A: GitHub Pages (automático con GitHub Actions)

El proyecto incluye `base: './'` en `vite.config.ts` y el workflow `.github/workflows/deploy.yml`:

1. Sube este repositorio a GitHub en la rama `main`.
2. Ve a **Settings → Pages → Build and deployment → Source** y selecciona **GitHub Actions**.
3. Cada `git push` a `main` compilará y publicará automáticamente `dist/` en GitHub Pages.

### Opción B: Vercel

1. Importa el repositorio en [Vercel](https://vercel.com/).
2. Framework Preset: **Vite** · Build Command: `npm run build` · Output Directory: `dist`.
3. Haz clic en **Deploy**.
