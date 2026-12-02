export const PERSONAL_INFO = {
  name: 'Syed Haseeb Ahmed',
  initials: 'SH',
  title: 'Full Stack Developer (Laravel · React.js · MySQL)',
  roles: [
    'Full Stack Developer',
    'Laravel & MySQL Engineer',
    'React.js & Next.js Builder',
    'MERN Stack Developer',
  ],
  email: 'syedhaseeb9011@gmail.com',
  phone: '0330-1246651',
  location: 'Malir, Karachi, Pakistan',
  linkedin: 'https://www.linkedin.com/in/syed-haseeb-ahmed-80464025a',
  github: 'https://github.com/syedhaseeb2005',
  resumePath: '/Syed_Haseeb_Ahmed_Resume.pdf',
  profileImage: '/profile.jpg',
  summary:
    'Full Stack Developer with hands-on experience building scalable web applications across real estate, logistics, ride-hailing, and service domains using MERN and Laravel. Contributed to a ride-hailing platform that reached 1,000+ downloads within its first month, and built admin panels for staff, document delivery, and loan management systems. Adept at REST API design, database work, and delivering clean, maintainable code within team environments.',
};

export const QUICK_STATS = [
  {
    label: 'Current Role',
    value: 'Jun 2024',
    detail: 'Started at Weblinx Solutions',
  },
  {
    label: 'Education',
    value: '6th Semester',
    detail: 'BSCS at Iqra University',
  },
  {
    label: 'Delivered Work',
    value: '5+ Projects',
    detail: 'Web apps & live admin panels',
  },
];

export const SKILL_GROUPS = [
  {
    category: 'Frontend',
    accent: 'cyan',
    items: [
      'React.js',
      'Next.js',
      'Vue.js',
      'TailwindCSS',
      'Bootstrap',
      'HTML5',
      'CSS3',
      'JavaScript (ES6+)',
    ],
  },
  {
    category: 'Backend',
    accent: 'violet',
    items: [
      'Node.js',
      'Express.js',
      'Laravel (PHP)',
      'REST API Design',
      'JWT Authentication',
    ],
  },
  {
    category: 'Databases',
    accent: 'cyan',
    items: ['MySQL', 'MongoDB', 'Schema Design', 'Query Optimization'],
  },
  {
    category: 'Tools & Cloud',
    accent: 'violet',
    items: ['AWS', 'cPanel', 'Git', 'GitHub', 'Postman'],
  },
];

export const EXPERIENCES = [
  {
    role: 'Laravel Developer',
    company: 'Weblinx Solutions',
    location: 'Karachi, Pakistan',
    period: 'Jun 2024 – Present',
    highlights: [
      'Develop and maintain admin panels and web-based applications using Laravel and MySQL.',
      'Worked on staff management, document delivery, and loan management systems.',
      'Build frontend interfaces with React.js and TailwindCSS alongside Laravel backend work.',
    ],
    stack: ['Laravel', 'MySQL', 'React.js', 'TailwindCSS', 'REST APIs'],
  },
];

export const PROJECTS = [
  {
    id: 'contracthubs',
    title: 'ContractHubs',
    subtitle: 'Digital Real Estate Platform (Dubai)',
    description:
      'Built multi-step contract workflows with UAE PASS authentication and KYC verification. Delivered role-based dashboards for landlord, tenant, and admin users.',
    stack: ['Next.js', 'React.js', 'TailwindCSS', 'REST APIs'],
    iconType: 'building',
    gradient: 'from-sky-500/30 via-blue-600/20 to-indigo-500/30',
    accentColor: '#38BDF8',
    links: [],
  },
  {
    id: 'garagepro',
    title: 'GaragePro',
    subtitle: 'Workshop Management System',
    description:
      'End-to-end workshop platform covering vehicle tracking, service bookings, and invoicing across 3 user roles.',
    stack: ['React.js', 'Laravel', 'MySQL'],
    iconType: 'car',
    gradient: 'from-violet-500/30 via-indigo-600/20 to-sky-500/30',
    accentColor: '#8B5CF6',
    links: [],
  },
  {
    id: 'moeen',
    title: 'Moeen',
    subtitle: 'Ride-Hailing Application',
    description:
      'Ride booking, driver assignment, and dynamic pricing APIs with JWT authentication and an admin portal; reached 1,000+ downloads in its first month.',
    stack: ['Node.js', 'Express.js', 'MongoDB', 'React.js'],
    iconType: 'ride',
    gradient: 'from-cyan-500/30 via-teal-500/20 to-sky-600/30',
    accentColor: '#38BDF8',
    highlight: '1,000+ downloads in 1st month',
    links: [],
  },
  {
    id: 'boxygo',
    title: 'Boxygo',
    subtitle: 'Logistics Platform',
    description:
      'Shipment handling and payment APIs; restructured MySQL schemas for faster responses.',
    stack: ['Laravel', 'MySQL', 'REST APIs'],
    iconType: 'truck',
    gradient: 'from-blue-500/30 via-sky-500/20 to-violet-500/30',
    accentColor: '#38BDF8',
    links: [],
  },
  {
    id: 'fresh-and-glow',
    title: 'Fresh & Glow',
    subtitle: 'Cleaning Service Platform',
    description:
      'Service booking system with real-time pricing, VAT calculation, and server-side validation.',
    stack: ['Laravel', 'Blade', 'MySQL'],
    iconType: 'sparkles',
    gradient: 'from-emerald-500/25 via-cyan-500/20 to-sky-500/30',
    accentColor: '#38BDF8',
    links: [],
  },
  {
    id: 'admin-panels',
    title: 'Production Admin Panels',
    subtitle: 'Staff, Document Delivery & Loan Systems',
    description:
      'Suite of live enterprise admin portals built with Laravel and MySQL for staff operations, document delivery tracking, and loan management workflows.',
    stack: ['Laravel', 'MySQL', 'Blade', 'REST APIs'],
    iconType: 'admin',
    gradient: 'from-violet-500/30 via-purple-600/20 to-cyan-500/30',
    accentColor: '#8B5CF6',
    links: [
      {
        label: 'Staff Management',
        url: 'https://zstaff.kanpromax.com/',
        note: 'Live',
      },
      {
        label: 'Document Delivery',
        url: 'https://carryoo.app/admin/login',
        note: 'Live · Admin Login',
      },
      {
        label: 'Loan Management',
        url: 'https://loanmanagment.fryandeatfood.com/admin/login',
        note: 'Live · Admin Login',
      },
    ],
  },
];

export const EDUCATION = [
  {
    degree: 'BSCS (6th Semester)',
    level: 'Undergraduate',
    institution: 'Iqra University',
    type: 'degree',
  },
  {
    degree: 'MERN Stack Developer Program',
    level: 'Bootcamp / Program',
    institution: 'Saylani Institute',
    type: 'program',
  },
  {
    degree: 'Intermediate',
    level: 'Higher Secondary',
    institution: 'PECHS College',
    type: 'school',
  },
  {
    degree: 'Matriculation',
    level: 'Secondary',
    institution: 'CAA Model School',
    type: 'school',
  },
];

export const CERTIFICATIONS = [
  {
    title: 'MERN Stack Development Certificate',
    issuer: 'Saylani Institute',
    date: 'Jul 2024',
  },
];

export const LANGUAGES = [
  { name: 'Urdu', level: 'Professional Working Proficiency' },
  { name: 'English', level: 'Limited Working Proficiency' },
];

export const INTERESTS = ['Coding', 'Cricket', 'Swimming', 'Traveling'];

export const NAV_LINKS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];
