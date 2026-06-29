export interface Project {
  id: string
  name: string
  year: string
  description: string
  tags: string[]
  url: string
  active?: boolean
  inProgress?: boolean
}

export const projects: Project[] = [
  {
    id: 'campusshop',
    name: 'CampusShop',
    year: '2026',
    description:
      'Student marketplace built for campus commerce. A platform where students buy, sell, and connect within their campus ecosystem — focused on trust, speed, and local relevance.',
    tags: ['Marketplace', 'E-Commerce', 'React', 'Node.js', 'MongoDB'],
    url: 'https://campusshopng.vercel.app', // ← replace with real URL
  },
  {
    id: 'tallyng',
    name: 'Tallyng',
    year: '2026',
    description:
      "A public platform that turns government agency complaints into permanent, searchable pages with timelines and support tracking, so they never get lost in private email inboxes.",
    tags: ['SaaS', 'Real-time', 'Next.js', 'Supabase', 'TypeScript'],
    url: 'https://tallyng.com', // ← replace with real URL
    inProgress: true,
  },
  {
    id: 'curriq',
    name: 'Curriq',
    year: '2026',
    description:
      "A real-time academic platform that maps actual lecture coverage and connects students, showing the difference between what was planned and what was actually taught.",
    tags: ['Platform', 'Community', 'Next.js', 'TypeScript', 'PostgreSQL'],
    url: 'https://curriq.com', // ← replace with real URL
    inProgress: true,
  },
]

