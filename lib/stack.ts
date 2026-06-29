export interface StackCategory {
  label: string
  items: string[]
}

export const stack: StackCategory[] = [
  {
    label: 'Frontend',
    items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'GSAP'],
  },
  {
    label: 'Backend',
    items: ['Node.js', 'Express', 'Prisma', 'REST API'],
  },
  {
    label: 'Database & Platform',
    items: ['PostgreSQL', 'MongoDB', 'Supabase', 'Vercel', 'Cloudinary', 'Resend'],
  },
]
