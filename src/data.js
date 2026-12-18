// All your portfolio content lives here. Edit this file to change text, skills, projects, etc.

const devicon = (name) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${name}/${name}-original.svg`

// Words that the hero "typing" animation cycles through
export const roles = [
  'Aspiring Full-Stack Developer',
  'Second-year BSIT Student',
  'Always Learning',
]

export const skills = [
  {
    name: 'HTML5',
    icon: devicon('html5'),
    alt: 'HTML5 logo',
    category: 'Front End',
    desc: 'Semantic structure and forms.',
  },
  {
    name: 'CSS3',
    icon: devicon('css3'),
    alt: 'CSS3 logo',
    category: 'Front End',
    desc: 'Styling, layouts, and responsive design.',
  },
  {
    name: 'JavaScript',
    icon: devicon('javascript'),
    alt: 'JavaScript logo',
    category: 'Front End',
    desc: 'Basic interactivity and DOM manipulation.',
  },
  {
    name: 'React',
    icon: devicon('react'),
    alt: 'React logo',
    category: 'Front End',
    desc: 'Currently learning components, props, and state.',
    status: 'Learning',
  },
  {
    name: 'Laravel',
    icon: devicon('laravel'),
    alt: 'Laravel logo',
    category: 'Back End',
    desc: 'Currently learning Laravel basics and MVC structure.',
    status: 'Learning',
  },
  { name: 'PHP', icon: devicon('php'), alt: 'PHP logo', category: 'Back End', desc: 'PHP web application development.' },
  { name: 'MySQL', icon: devicon('mysql'), alt: 'MySQL logo', category: 'Database', desc: 'Relational database used in web projects.' },
  {
    name: 'Java',
    icon: devicon('java'),
    alt: 'Java logo',
    category: 'Languages',
    desc: 'Console applications and programming fundamentals.',
  },
  {
    name: 'Python',
    icon: devicon('python'),
    alt: 'Python logo',
    category: 'Languages',
    desc: 'Basic scripting and small console projects.',
  },
  {
    name: 'VS Code',
    icon: devicon('vscode'),
    alt: 'VS Code logo',
    category: 'Tools',
    desc: 'Code editor I use for building projects.',
  },
  { name: 'Git', icon: devicon('git'), alt: 'Git logo', category: 'Tools', desc: 'Version control.' },
  { name: 'Netlify', icon: 'https://cdn.simpleicons.org/netlify', alt: 'Netlify logo', category: 'Tools', desc: 'Web deployment.' },
  { name: 'XAMPP', icon: 'https://cdn.simpleicons.org/xampp', alt: 'XAMPP logo', category: 'Tools', desc: 'Local PHP and MySQL development.' },
  {
    name: 'GitHub',
    icon: devicon('github'),
    alt: 'GitHub logo',
    category: 'Tools',
    desc: 'Used for storing and sharing repositories.',
    invert: true,
  },
]

// Certificates section. Put the image in public/certificates/ and add a new entry here.
export const certificates = [
  {
    id: 1,
    title: 'Hands-On Laravel Framework Workshop',
    issuer: 'Ethel Programming Computer Programming Services',
    date: 'August 31, 2026',
    type: 'Certificate of Participation',
    image: 'certificates/laravel-workshop.webp',
  },
]

/*
  PROJECTS
  - type:      'web' or 'console' (which tab it shows under)
  - featured:  true = big card at the top of the grid
  - icon:      a Font Awesome icon class (https://fontawesome.com/search?ic=free)
  - slug:      the folder name shown in the card's title bar (~/projects/<slug>)
  - image:     a screenshot in public/projects/ (optional)
  - highlights: short bullet points, shown on featured cards
  - modules:   the app's main parts, shown as a mini dashboard when there's no screenshot
  - tech:      tech chips
  - demo:      a live link (leave '' until it's deployed)
*/
export const projects = [
  // ---------- WEB ----------
  {
    title: 'Climbex',
    slug: 'climbex',
    type: 'web',
    featured: true,
    icon: 'fa-solid fa-ranking-star',
    tag: 'Final project · Team of 2',
    desc: 'A school project: a marketplace where Mobile Legends players hire ID-verified, rated "pilots" to climb the ranked ladder — with online payment held safely until the customer confirms the climb. Not affiliated with Moonton or Mobile Legends: Bang Bang.',
    highlights: [
      'Three roles: customer, pilot and admin, each with its own dashboard',
      'PayMongo payments (GCash, Maya, QR Ph, card) confirmed automatically by webhook',
      'Live customer ↔ pilot chat, automatic pricing and ID + selfie verification',
    ],
    image: 'projects/climbex.webp',
    tech: ['PHP 8', 'MySQL', 'JavaScript', 'PayMongo API'],
    github: 'https://github.com/jesrielpandan26-svg/climbex',
    demo: 'https://climbex.gamer.gd',
  },
  {
    title: 'StaySync',
    slug: 'staysync',
    type: 'web',
    featured: true,
    icon: 'fa-solid fa-house-user',
    tag: 'Boarding house management system',
    desc: 'A management system for a boarding house: the owner manages rooms, tenants, maintenance requests and announcements, while tenants log in to see their room and send requests.',
    highlights: [
      'Separate admin and tenant dashboards with role-based access',
      'Object-oriented design: manager classes, models and custom exceptions',
      'Room capacity checks, duplicate-tenant protection and JSON data storage',
    ],
    modules: ['Rooms', 'Tenants', 'Requests', 'Announcements'],
    tech: ['Python', 'Flask', 'Jinja', 'OOP'],
    github: 'https://github.com/jesrielpandan26-svg/staysync-system',
    demo: '',
  },
  {
    title: 'Jesriel Portfolio',
    slug: 'portfolio',
    type: 'web',
    icon: 'fa-solid fa-code',
    desc: 'This site. A React portfolio with a custom student-ID intro, a design-token system and scroll-aware navigation.',
    tech: ['React', 'Vite', 'CSS'],
    github: 'https://github.com/jesrielpandan26-svg/JESRIEL-portfolio',
    demo: 'https://jesrielpandan26-svg.github.io/JESRIEL-portfolio/',
  },

  // ---------- CONSOLE ----------
  {
    title: 'Who Wants to Be a Billionaire',
    slug: 'billionaire-game',
    type: 'console',
    icon: 'fa-solid fa-dice',
    desc: 'An interactive console quiz game inspired by Who Wants to Be a Millionaire.',
    command: 'java BillionaireGame',
    tech: ['Java'],
    github: 'https://github.com/jesrielpandan26-svg/-who-wants-to-be-a-billionaire-console-game',
  },
]



// handle: optional text under the name (otherwise it's taken from the end of the URL)
export const socials = [
  {
    name: 'LinkedIn',
    className: 'linkedin',
    icon: 'fa-linkedin-in',
    url: 'https://www.linkedin.com/in/jesriel-dave-pandan-a79165453/',
    handle: 'Jesriel Dave Pandan',
  },
  { name: 'GitHub', className: 'github', icon: 'fa-github', url: 'https://github.com/jesrielpandan26-svg' },
  { name: 'Facebook', className: 'facebook', icon: 'fa-facebook-f', url: 'https://www.facebook.com/jesrieldave.pandan/' },
  { name: 'Telegram', className: 'telegram', icon: 'fa-telegram', url: 'https://t.me/Asrileee' },
  { name: 'Instagram', className: 'instagram', icon: 'fa-instagram', url: 'https://www.instagram.com/rielzyyyyyyyy/' },
]

// Shown on the "Email me" card in Contact (copy button + opens the visitor's email app)
export const CONTACT_EMAIL = 'jesrielpandan26@gmail.com'
