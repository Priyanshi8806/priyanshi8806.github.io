// Site-wide settings. Most personal info lives here; page content lives in src/content and src/data.

export const site = {
  name: 'Priyanshi',
  initials: 'P',

  description:
    'Research portfolio of Priyanshi — Information Systems, Economics of AI, Human–AI Interaction, and Operations.',

  // Shown above the headline on the home page.
  status:
    'Research Associate at ISB · Information Systems · Operations & AI',

  // The research question highlighted on the home page.
  question:
    'How can AI, reliable information, and optimisation improve decisions under uncertainty?',

  // Short introduction shown on the home page.
  intro:
    'I am a Research Associate in Information Systems at the Indian School of Business. My work examines geographic differences in LLM responses, AI coding assistants, and technology adoption through large-scale datasets and quantitative analysis. Previously, at Kuehne+Nagel, I worked on freight operations, warehouse management systems, inventory scheduling, and Excel-based truck capacity planning. These experiences motivate my interest in how emerging technologies and optimisation can support robust decisions in supply chains and organizations.',

  role: 'Research Associate, Indian School of Business',
  location: 'Hyderabad, India',
  email: 'priyanshi8806@gmail.com',

  // Leave a value empty ('') to hide that link.
  links: {
    scholar: '',
    github: 'https://github.com/Priyanshi8806',
    linkedin: 'https://www.linkedin.com/in/priyanshi-35135118a/',
    orcid: '',
    x: '',
  },

  // Leave empty to hide the booking link.
  booking: '',

  // Static CV PDF stored in /public.
  cvPdf: '/Priyanshi_IS.pdf',

  // Privacy-friendly analytics. Leave empty if unused.
  goatcounter: '',
};

export const nav = [
  { href: '/research/', label: 'Research' },
  { href: '/agenda/', label: 'Agenda' },
  { href: '/explainers/', label: 'Explainers' },
  { href: '/notebook/', label: 'Notebook' },
  { href: '/reading/', label: 'Reading' },
  { href: '/photos/', label: 'Photos' },
  { href: '/cv/', label: 'CV' },
];
