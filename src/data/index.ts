import type { Skill, Project, Experience } from '../types'

export const skills: Skill[] = [
  { name: 'HTML', icon: '<HTML>' },
  { name: 'CSS', icon: '{CSS}' },
  { name: 'JavaScript', icon: 'JS' },
  { name: 'React.js', icon: '⚛️' },
  { name: 'Next.js', icon: '▲' },
  { name: 'Tailwind CSS', icon: 'TW' },
  { name: 'Figma', icon: 'FG' },
  { name: 'Canva', icon: 'CV' },
  { name: 'Java', icon: '☕' },
  { name: 'MongoDB', icon: 'MDB' },
  { name: 'Git & GitHub', icon: 'Git' },
  { name: 'Responsive UI Design', icon: 'UI' },
]

export const projects: Project[] = [
  {
    title: 'Auction Management',
    role: 'Front-End Developer | Academic Project',
    description: 'Developed the front-end of a web-based system for tracking and managing auction items. Contributed to front-end development using React with a modular, component-based structure. Assisted in data handling and UI logic to support auction tracking and management features.',
    technologies: ['React', 'Next.js', 'Tailwind'],
    video: 'Bus Reservation.mp4',
    github: '#',
    demo: '#'
  },
  {
    title: 'Ads2Go Project',
    role: 'UI Designer & Front-End Developer | Academic Project',
    description: 'Designed and developed responsive User and Admin web dashboards and a Driver mobile application, ensuring consistent UI/UX, intuitive navigation, and accessible design across platforms. Prioritized user experience, accessibility, and ease of use for different roles. Assisted in backend integration to support application functionality and data flow across the system.',
    technologies: ['React', 'Next.js', 'Tailwind'],
    embed: 'https://embed.figma.com/proto/AYVLBrqAn0WdO7gvNUroGK/Lopez_Pawsible-Companion?node-id=226-869&p=f&scaling=scale-down&content-scaling=fixed&page-id=22%3A10&starting-point-node-id=114%3A184&show-proto-sidebar=1&embed-host=share',
    github: '#',
    demo: '#'
  },
  {
    title: 'Pawsible Companion',
    role: 'UI/UX Designer | Personal Project',
    description: 'A personal design project focused on creating an intuitive and user-friendly interface for a pet companion application. Designed comprehensive prototypes using Figma, emphasizing user experience, visual design, and interactive elements. Explored modern design patterns and accessibility considerations to create an engaging digital experience.',
    technologies: ['Figma', 'UI/UX Design', 'Prototyping'],
    embed: 'https://embed.figma.com/proto/AYVLBrqAn0WdO7gvNUroGK/Lopez_Pawsible-Companion?node-id=114-184&p=f&scaling=min-zoom&content-scaling=fixed&page-id=22%3A10&starting-point-node-id=114%3A184&show-proto-sidebar=1&embed-host=share',
    github: '#',
    demo: '#'
  },
  {
    title: 'Bus Reservation',
    role: 'UI/UX Designer | Group Academic Project',
    description: 'A collaborative academic project focused on designing a comprehensive bus reservation system prototype. Worked as part of a team to create user-friendly interfaces for booking and managing bus reservations. Utilized Figma to develop interactive prototypes with emphasis on user flow, accessibility, and intuitive navigation for both passengers and administrators.',
    technologies: ['Figma', 'UI/UX Design', 'Prototyping'],
    embed: 'https://embed.figma.com/proto/ZnpVmOkeHk7Vl8eFV98OXX/Bus-Reservation-Prototype--Community-?node-id=370-2&p=f&scaling=contain&content-scaling=fixed&page-id=0%3A1&embed-host=share',
    github: '#',
    demo: '#'
  }
]

export const experiences: Experience[] = [
  {
    title: 'Senior Full Stack Developer',
    company: 'Tech Innovations Inc.',
    period: '2022 - Present',
    description: [
      'Led development of scalable web applications serving 100K+ users',
      'Architected cloud infrastructure reducing costs by 40%',
      'Mentored team of 5 junior developers'
    ]
  },
  {
    title: 'Software Developer',
    company: 'Digital Solutions',
    period: '2018 - 2020',
    description: [
      'Developed responsive web applications using React and Node.js',
      'Optimized database queries improving performance by 50%',
      'Collaborated in agile development environment'
    ]
  }
]
