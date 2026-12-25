module.exports = {
  email: 'otmane.elbourki@gmail.com',
  phone: '+33 7 75 73 57 51',
  location: 'Paris / Île-de-France · Rabat, Morocco',

  socialMedia: [
    {
      name: 'GitHub',
      url: 'https://github.com/oelbourki',
    },
    {
      name: 'Linkedin',
      url: 'https://www.linkedin.com/in/oelbourki',
    },
    {
      name: 'Resume',
      url: '/resume.pdf',
      ariaLabel: 'CV in English (PDF)',
    },
    // Temporarily hidden — uncomment to restore French CV link across nav, hero, menu, footer, and social rail.
    // {
    //   name: 'ResumeFr',
    //   url: '/resume_fr.pdf',
    //   ariaLabel: 'CV in French (PDF)',
    // },
  ],

  navLinks: [
    { name: 'Experience', fr: 'Expérience', url: '/#jobs' },
    { name: 'Projects', fr: 'Projets', url: '/#projects' },
    { name: 'Writing', fr: 'Articles', url: '/#writing' },
    { name: 'About', fr: 'À propos', url: '/#about' },
    { name: 'Community', fr: 'Communauté', url: '/#community' },
    { name: 'Contact', fr: 'Contact', url: '/#contact' },
  ],

  colors: {
    green: '#0297de',
    navy: '#02070a',
    darkNavy: '#010508',
  },

  srConfig: (delay = 200, viewFactor = 0.25) => ({
    origin: 'bottom',
    distance: '20px',
    duration: 500,
    delay,
    rotate: { x: 0, y: 0, z: 0 },
    opacity: 0,
    scale: 1,
    easing: 'cubic-bezier(0.645, 0.045, 0.355, 1)',
    mobile: true,
    reset: false,
    useDelay: 'always',
    viewFactor,
    viewOffset: { top: 0, right: 0, bottom: 0, left: 0 },
  }),
};
