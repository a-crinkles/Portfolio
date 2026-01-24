export interface Skill {
  name: string
  icon: string
}

export interface Project {
  title: string
  description: string
  role: string
  technologies: string[]
  video?: string
  embed?: string
  github?: string
  demo?: string
}

export interface Experience {
  title: string
  company: string
  period: string
  description: string[]
}
