export interface Project {
  id: string
  title: string
  shortDescription: string
  fullDescription: string
  cover: string
  images?: string[]
  videoUrl?: string
  bilibiliId?: string
  youtubeId?: string
  githubUrl?: string
  demoUrl?: string
  paperUrl?: string
  techStack: string[]
  highlights?: string[]
  role?: string
  duration?: string
  category: ProjectCategory
  featured?: boolean
  date: string
}

export type ProjectCategory =
  | 'slam'
  | 'detection'
  | 'segmentation'
  | 'calibration'
  | 'optimization'
  | 'other'

export interface Experience {
  id: string
  company: string
  role: string
  duration: string
  location?: string
  description: string[]
  techStack: string[]
}

export interface Education {
  school: string
  degree: string
  major: string
  duration: string
  description?: string
}

export interface Skill {
  category: string
  items: {
    name: string
    level: number // 1-5
  }[]
}
