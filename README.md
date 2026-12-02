# Renova React

Landing page de Renova desarrollada con React y Vite. Presenta los servicios de
reforma de la empresa y permite navegar entre las secciones mediante anclas
internas.

## Requisitos

- Node.js
- npm

## Instalación

```bash
npm install
```

## Desarrollo

Inicia el servidor de Vite:

```bash
npm run dev
```

## Scripts

| Comando           | Descripción                                    |
| ----------------- | ---------------------------------------------- |
| `npm run dev`     | Inicia el entorno de desarrollo.               |
| `npm run lint`    | Ejecuta ESLint sobre el proyecto.              |
| `npm run build`   | Genera la versión de producción en `dist/`.    |
| `npm run preview` | Sirve localmente la compilación de producción. |

## Tecnologías

- React 19
- Vite
- JavaScript con JSX
- CSS Modules
- ESLint

## Estructura

```text
src/
├── assets/                    # Imágenes y fuentes
├── components/
│   ├── layout/                # Header, Footer y PageLayout
│   ├── sections/              # Secciones de la página
│   └── ui/                    # Componentes reutilizables
├── data/
│   └── lang/es/               # Contenido y textos en español
├── pages/                     # Páginas de la aplicación
├── styles/                    # Estilos globales y reset
├── utils/                     # Utilidades compartidas
└── main.jsx                   # Punto de entrada
```

## Organización de páginas

Las páginas se crean en `src/pages/`. `Home.jsx` compone las secciones de la
landing y las envuelve con `PageLayout`, que añade de forma común:

```jsx
<PageLayout>{/* Contenido de la página */}</PageLayout>
```

El layout renderiza el Header, el elemento `main` y el Footer.

## Contenidos y traducciones

Los textos de la página se encuentran principalmente en:

- `src/data/lang/es/home.js`
- `src/data/lang/es/common.js`
- `src/data/lang/es/form.js`

Los datos de contacto compartidos, como teléfono y enlaces externos, se
encuentran en `src/data/contact.js`.

## Estilos

- `src/styles/global.css` contiene el reset, las variables de diseño y las
  utilidades globales.
- Cada componente utiliza un archivo `*.module.css` para mantener sus estilos
  encapsulados.
- Los componentes visuales reutilizables se encuentran en
  `src/components/ui/`.

## Estado actual

- La aplicación contiene una única página y navegación por IDs internos.
- El formulario de contacto no envía datos ni está conectado a un backend.
- La versión de producción se genera en `dist/`.
