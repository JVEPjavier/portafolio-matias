import { getPermalink, getBlogPermalink, getAsset } from './utils/permalinks';

export const headerData = {
  links: [
    {
      text: 'Inicio',
      href: getPermalink('/'),
    },
    {
      text: 'Sobre mí',
      href: getPermalink('/about'),
    },
    {
      text: 'Habilidades',
      href: getPermalink('/#habilidades'),
    },
    {
      text: 'Blog',
      href: getBlogPermalink(),
    },
    {
      text: 'Contacto',
      href: getPermalink('/contact'),
    },
  ],
  actions: [
    {
      text: 'Descargar CV',
      href: 'https://mvarela.jdevcloud.com/wp-content/uploads/2025/12/curriculum-Matias-Varela.pdf',
      target: '_blank',
    },
  ],
};

export const footerData = {
  links: [
    {
      title: 'Navegación',
      links: [
        { text: 'Inicio', href: getPermalink('/') },
        { text: 'Sobre mí', href: getPermalink('/about') },
        { text: 'Habilidades', href: getPermalink('/#habilidades') },
        { text: 'Blog', href: getBlogPermalink() },
        { text: 'Contacto', href: getPermalink('/contact') },
      ],
    },
    {
      title: 'Redes Sociales',
      links: [
        { text: 'LinkedIn', href: 'https://www.linkedin.com/in/matias-varela-0596023a0/', target: '_blank' },
        { text: 'Instagram', href: 'https://www.instagram.com/matiasvarela.7/', target: '_blank' },
        { text: 'WhatsApp', href: 'https://wa.me/+56932705341', target: '_blank' },
      ],
    },
    {
      title: 'Recursos',
      links: [
        { text: 'Blog', href: getBlogPermalink() },
        {
          text: 'Descargar CV',
          href: 'https://mvarela.jdevcloud.com/wp-content/uploads/2025/12/curriculum-Matias-Varela.pdf',
          target: '_blank',
        },
        { text: 'RSS Feed', href: getAsset('/rss.xml'), target: '_blank' },
      ],
    },
  ],
  secondaryLinks: [
    { text: 'Términos', href: getPermalink('/terms') },
    { text: 'Privacidad', href: getPermalink('/privacy') },
  ],
  socialLinks: [
    {
      ariaLabel: 'LinkedIn',
      icon: 'tabler:brand-linkedin',
      href: 'https://www.linkedin.com/in/matias-varela-0596023a0/',
    },
    { ariaLabel: 'Instagram', icon: 'tabler:brand-instagram', href: 'https://www.instagram.com/matiasvarela.7/' },
    { ariaLabel: 'WhatsApp', icon: 'tabler:brand-whatsapp', href: 'https://wa.me/+56932705341' },
    { ariaLabel: 'RSS', icon: 'tabler:rss', href: getAsset('/rss.xml') },
  ],
  footNote: `
    Hecho con ❤️ usando <a class="text-cyan-teal hover:underline dark:text-cyan-teal" href="https://astro.build" target="_blank">Astro</a> · Todos los derechos reservados.
  `,
};
