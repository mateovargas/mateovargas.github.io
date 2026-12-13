export const SITE = {
  name: 'Mateo Vargas',
  tagline: 'Software developer in San Diego, building for the web and for games.',
  description:
    'Mateo Vargas is a software developer in San Diego, California, working in web development and game programming.',
  /**
   * Where the contact form sends messages. The old site's form was never
   * connected to anything. Paste a form-service endpoint here to turn it on
   * (e.g. a Formspree form URL like https://formspree.io/f/xxxxxxx).
   */
  contactFormEndpoint: '',
};

export const NAV = [
  { href: '/', label: 'About' },
  { href: '/experience.html', label: 'Experience' },
  { href: '/portfolio.html', label: 'Portfolio' },
  { href: '/contact.html', label: 'Contact' },
  { href: '/references.html', label: 'References' },
] as const;

export type NavLabel = (typeof NAV)[number]['label'];

export const SOCIALS = [
  { href: 'https://github.com/mateovargas', label: 'GitHub', icon: 'github' },
  { href: 'https://www.linkedin.com/in/mateo-vargas-03896189/', label: 'LinkedIn', icon: 'linkedin' },
  { href: 'https://stackoverflow.com/users/8803156/matvargas', label: 'Stack Overflow', icon: 'stack-overflow' },
] as const;
