# 🎨 Guía de Personalización del Portafolio

Este documento te ayudará a personalizar tu portafolio profesional.

## 📝 Configuración Básica

### 1. Información del Sitio (`src/config.yaml`)

Actualiza estos campos con tu información:

```yaml
site:
  name: Tu Nombre
  site: 'https://tu-dominio.com'

metadata:
  title:
    default: Tu Nombre - Portafolio
  description: 'Tu descripción profesional aquí'
  twitter:
    handle: '@tu_usuario'
    site: '@tu_usuario'
```

### 2. Navegación (`src/navigation.ts`)

Ya está configurada para un portafolio simple:

- Inicio
- Sobre mí
- Proyectos
- Blog
- Contacto

Actualiza el link del CV en la línea 16:

```typescript
actions: [{ text: 'Ver CV', href: 'TU_LINK_AL_CV', target: '_blank' }];
```

### 3. Redes Sociales

En `src/navigation.ts` (líneas 26-30), actualiza los links:

```typescript
socialLinks: [
  { ariaLabel: 'GitHub', icon: 'tabler:brand-github', href: 'TU_GITHUB' },
  { ariaLabel: 'LinkedIn', icon: 'tabler:brand-linkedin', href: 'TU_LINKEDIN' },
  { ariaLabel: 'X', icon: 'tabler:brand-x', href: 'TU_TWITTER' },
];
```

## 🎨 Colores Personalizados

### Modo Oscuro

- Fondo principal: `#0F172A` (slate-900)
- Fondo secundario: `#020617` (slate-950)
- Texto principal: `#E5E7EB` (gray-200)
- Texto secundario: `#94A3B8` (slate-400)
- Acento: `#38BDF8` (celeste tech)

### Modo Claro

- Fondo: `#FFFFFF` (blanco)
- Texto principal: `#0F172A` (slate-900)
- Texto secundario: `#64748B` (slate-500)
- Acento: `#0EA5E9` (sky-500)

Para cambiar colores, edita: `src/components/CustomStyles.astro`

## 📄 Páginas Principales

### Página de Inicio (`src/pages/index.astro`)

La página principal donde presentas tu trabajo. Personaliza:

- Hero section con tu nombre y descripción
- Sección de proyectos destacados
- Call to action

### Sobre Mí (`src/pages/about.astro`)

Tu biografía profesional, experiencia y habilidades.

### Contacto (`src/pages/contact.astro`)

Formulario de contacto y tus datos.

### Blog (`src/pages/[...blog]/`)

Sistema de blog completo con:

- Categorías
- Tags
- RSS automático
- Búsqueda

## ✍️ Crear Posts de Blog

Crea archivos `.md` o `.mdx` en `src/data/post/`:

```markdown
---
publishDate: 2025-01-15T00:00:00Z
title: 'Título de tu post'
excerpt: Breve descripción del post
image: ~/assets/images/tu-imagen.png
category: Categoría
tags:
  - tag1
  - tag2
---

## Tu contenido aquí

Escribe en Markdown o MDX (con componentes React/Vue/Svelte).
```

## 🖼️ Imágenes

- **Para procesamiento**: `src/assets/images/` (optimización automática)
- **Estáticas**: `public/` (servidas directamente)

## 🚀 Comandos Útiles

```bash
# Desarrollo
npm run dev

# Verificar errores
npm run check

# Formatear código
npm run fix

# Construir para producción
npm run build

# Vista previa
npm run preview
```

## 📱 Responsive Design

El template es completamente responsive. Usa estas clases de Tailwind:

- `sm:` - tablets (640px+)
- `md:` - desktop pequeño (768px+)
- `lg:` - desktop (1024px+)
- `xl:` - desktop grande (1280px+)

## 🌙 Modo Oscuro

El modo oscuro se activa automáticamente según las preferencias del sistema.
Los usuarios pueden cambiarlo con el botón de tema en el header.

## 📊 SEO

El template incluye:

- ✅ Meta tags automáticos
- ✅ Open Graph para redes sociales
- ✅ Twitter Cards
- ✅ Sitemap automático
- ✅ RSS Feed
- ✅ robots.txt

Configura en `src/config.yaml`.

## 🔧 Componentes Reutilizables

En `src/components/widgets/` encontrarás:

- `Hero.astro` - Secciones hero
- `Features.astro` - Características/habilidades
- `Content.astro` - Contenido con imágenes
- `CallToAction.astro` - Botones de acción
- `Testimonials.astro` - Testimonios
- `Steps.astro` - Timeline/experiencia
- Y más...

## 📦 Deployment

### Netlify

Ya configurado en `netlify.toml`. Solo conecta tu repo.

### Vercel

Deploy directo desde GitHub. Compatible out-of-the-box.

### Docker

```bash
docker-compose up -d
```

Disponible en `http://localhost:8080`

## 💡 Tips

1. **Optimiza imágenes**: Usa formatos modernos (WebP, AVIF)
2. **Lazy loading**: Automático para imágenes en markdown
3. **TypeScript**: Todo está tipado, aprovéchalo
4. **Components**: Reutiliza componentes para mantener consistencia
5. **Dark mode**: Prueba ambos modos al diseñar

## 🐛 Solución de Problemas

### Error de build

```bash
npm run check
```

### Problemas de caché

```bash
rm -rf node_modules .astro dist
npm install
```

### Imágenes no cargan

- Verifica la ruta (usa `~/assets/` para imports)
- Asegúrate de que la imagen existe

## 📚 Recursos

- [Documentación de Astro](https://docs.astro.build)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [MDX](https://mdxjs.com/)
- [TypeScript](https://www.typescriptlang.org/docs)

---

¡Buena suerte con tu portafolio! 🚀
