# Organización de Eventos y Protocolo Unificado

Plataforma educativa frontend del curso, construida con [Astro](https://astro.build).

## Requisitos

- Node.js 18+
- npm

## Desarrollo

```bash
npm install
npm run dev
```

Abre [http://localhost:4321](http://localhost:4321).

## Build y despliegue (Netlify)

```bash
npm run build
```

El directorio de salida es `dist/`. Netlify usa la configuración en `netlify.toml`.

## Estructura

```
src/
  components/     # Componentes reutilizables
  layouts/        # Layouts de página
  pages/          # index + [...slug] dinámico
  styles/         # CSS global y variables
  data/
    manual-tree.ts  # Índice del manual (fuente de verdad)
    manual.ts       # Rutas, slugs y navegación
```

## Añadir contenido

- Edita el índice en `src/data/manual-tree.ts` (módulos, secciones y apartados).
- Las páginas se generan automáticamente en `src/pages/[...slug].astro`.
- Sustituye el bloque «Contenido pendiente» añadiendo el material en cada plantilla o creando componentes de contenido.
