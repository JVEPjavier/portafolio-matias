# 🚀 Portafolio Profesional

Portafolio personal construido con **[Astro 5.0](https://astro.build/) + [Tailwind CSS](https://tailwindcss.com/)**, diseñado con las mejores prácticas web modernas.

## ✨ Características

- ✅ **Optimizado para producción** con scores perfectos en PageSpeed Insights
- ✅ **Diseño moderno** con Tailwind CSS y modo oscuro/claro
- ✅ **Blog técnico** con RSS automático, soporte MDX, categorías y tags
- ✅ **Optimización de imágenes** usando Astro Assets
- ✅ **SEO optimizado** con sitemap automático y Open Graph tags
- ✅ **Paleta de colores personalizada** con temas azul oscuro profesional
- ✅ **Tipografía moderna** con Inter Variable Font
- ✅ **Completamente tipado** con TypeScript

## 🎨 Paleta de Colores

### Modo Oscuro

- **Fondo principal:** `#0F172A` (slate-900)
- **Fondo secundario:** `#020617` (slate-950)
- **Texto principal:** `#E5E7EB` (gray-200)
- **Texto secundario:** `#94A3B8` (slate-400)
- **Acento:** `#38BDF8` (sky-400 - celeste tech)

### Modo Claro

- **Fondo principal:** `#FFFFFF` (white)
- **Texto principal:** `#0F172A` (slate-900)
- **Texto secundario:** `#64748B` (slate-500)
- **Acento:** `#0EA5E9` (sky-500)

## 🚀 Inicio Rápido

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Construir para producción
npm run build

# Vista previa de producción
npm run preview
```

## 📁 Estructura del Proyecto

```
/
├── public/
│   ├── _headers
│   └── robots.txt
├── src/
│   ├── assets/
│   │   ├── favicons/
│   │   ├── images/
│   │   └── styles/
│   │       └── tailwind.css
│   ├── components/
│   │   ├── blog/
│   │   ├── common/
│   │   ├── ui/
│   │   ├── widgets/
│   │   │   ├── Header.astro
│   │   │   └── ...
│   │   ├── CustomStyles.astro
│   │   ├── Favicons.astro
│   │   └── Logo.astro
│   ├── content/
│   │   ├── post/
│   │   │   ├── post-slug-1.md
│   │   │   ├── post-slug-2.mdx
│   │   │   └── ...
│   │   └-- config.ts
│   ├── layouts/
│   │   ├── Layout.astro
│   │   ├── MarkdownLayout.astro
│   │   └── PageLayout.astro
│   ├── pages/
│   │   ├── [...blog]/
│   │   │   ├── [category]/
│   │   │   ├── [tag]/
│   │   │   ├── [...page].astro
│   │   │   └── index.astro
│   │   ├── index.astro
│   │   ├── 404.astro
│   │   ├-- rss.xml.ts
│   │   └── ...
│   ├── utils/
│   ├── config.yaml
│   └── navigation.js
├── package.json
├── astro.config.ts
└── ...
```

- **`src/pages/`** - Páginas del sitio (routing automático basado en archivos)
- **`src/components/`** - Componentes reutilizables de Astro
- **`src/layouts/`** - Layouts de página
- **`src/content/`** - Colección de contenido (posts del blog)
- **`src/assets/`** - Imágenes, estilos y recursos estáticos procesados
- **`public/`** - Archivos estáticos servidos directamente
- **`src/config.yaml`** - Configuración principal del sitio

<br>

## 🛠️ Comandos Disponibles

| Comando             | Descripción                                       |
| :------------------ | :------------------------------------------------ |
| `npm install`       | Instala las dependencias                          |
| `npm run dev`       | Inicia servidor de desarrollo en `localhost:4321` |
| `npm run build`     | Construye el sitio para producción en `./dist/`   |
| `npm run preview`   | Previsualiza la build localmente                  |
| `npm run check`     | Verifica errores en el proyecto                   |
| `npm run fix`       | Ejecuta ESLint y formatea con Prettier            |
| `npm run astro ...` | Ejecuta comandos CLI de Astro                     |

<br>

## ⚙️ Configuración

Archivo de configuración principal: `./src/config.yaml`

```yaml
site:
  name: 'Example'
  site: 'https://example.com'
  base: '/' # Change this if you need to deploy to Github Pages, for example
  trailingSlash: false # Generate permalinks with or without "/" at the end

  googleSiteVerificationId: false # Or some value,

# Default SEO metadata
metadata:
  title:
    default: 'Example'
    template: '%s — Example'
  description: 'This is the default meta description of Example website'
  robots:
    index: true
    follow: true
  openGraph:
    site_name: 'Example'
    images:
      - url: '~/assets/images/default.png'
        width: 1200
        height: 628
    type: website
  twitter:
    handle: '@twitter_user'
    site: '@twitter_user'
    cardType: summary_large_image

i18n:
  language: en
  textDirection: ltr

apps:
  blog:
    isEnabled: true # If the blog will be enabled
    postsPerPage: 6 # Number of posts per page

    post:
      isEnabled: true
      permalink: '/blog/%slug%' # Variables: %slug%, %year%, %month%, %day%, %hour%, %minute%, %second%, %category%
      robots:
        index: true

    list:
      isEnabled: true
      pathname: 'blog' # Blog main path, you can change this to "articles" (/articles)
      robots:
        index: true

    category:
      isEnabled: true
      pathname: 'category' # Category main path /category/some-category, you can change this to "group" (/group/some-category)
      robots:
        index: true

    tag:
      isEnabled: true
      pathname: 'tag' # Tag main path /tag/some-tag, you can change this to "topics" (/topics/some-category)
      robots:
        index: false

    isRelatedPostsEnabled: true # If a widget with related posts is to be displayed below each post
    relatedPostsCount: 4 # Number of related posts to display

analytics:
  vendors:
    googleAnalytics:
      id: null # or "G-XXXXXXXXXX"

ui:
  theme: 'system' # Values: "system" | "light" | "dark" | "light:only" | "dark:only"
```

### Personalizar Diseño

Para personalizar fuentes, colores u otros elementos, edita:

- **`src/components/CustomStyles.astro`** - Variables de color y fuentes
- **`src/assets/styles/tailwind.css`** - Estilos personalizados de Tailwind
- **`tailwind.config.js`** - Configuración de Tailwind CSS

<br>

## 🚢 Deployment

### Deploy Manual

```bash
npm run build
```

Los archivos de producción se generan en la carpeta `dist/` y pueden ser desplegados en cualquier servicio de hosting.

### Deploy en Netlify

El proyecto incluye configuración para Netlify en `netlify.toml`.

### Deploy en Vercel

Compatible con Vercel out-of-the-box.

### Deploy con Docker

```bash
docker-compose up -d
```

El sitio estará disponible en `http://localhost:8080`

<br>

## 📝 Licencia

Este proyecto está bajo la licencia MIT. Ver el archivo [LICENSE](./LICENSE.md) para más detalles.

<br>

## 🙏 Créditos

Basado en el template [AstroWind](https://github.com/arthelokyo/astrowind) por Arthelokyo.
