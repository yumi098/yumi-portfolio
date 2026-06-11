import { Link } from 'react-router-dom'
import { Github, ExternalLink, Play, FileText } from 'lucide-react'
import type { Project } from '../lib/types'

interface Props {
  project: Project
  detailed?: boolean
}

export default function ProjectCard({ project, detailed = false }: Props) {
  return (
    <Link
      to={`/projects/${project.id}`}
      className="group block bg-dark-900 rounded-xl overflow-hidden border border-dark-800 hover:border-primary-500/50 transition-all hover:-translate-y-1"
    >
      {/* 封面 */}
      <div className="relative aspect-video bg-dark-800 overflow-hidden">
        {project.cover ? (
          <img
            src={project.cover}
            alt={project.title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-600">
            <span className="text-sm">No Image</span>
          </div>
        )}

        {/* hover 时显示播放按钮 */}
        {(project.bilibiliId || project.videoUrl) && (
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-primary-600/90 flex items-center justify-center">
              <Play size={28} className="text-white ml-1" />
            </div>
          </div>
        )}
      </div>

      {/* 内容 */}
      <div className="p-6">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="text-lg font-semibold group-hover:text-primary-400 transition">
            {project.title}
          </h3>
          {project.featured && (
            <span className="text-xs px-2 py-0.5 bg-primary-600/20 text-primary-400 rounded">
              ⭐ 精选
            </span>
          )}
        </div>

        <p className="text-sm text-gray-400 mb-4 line-clamp-2">
          {project.shortDescription}
        </p>

        {detailed && project.highlights && (
          <ul className="text-xs text-gray-500 space-y-1 mb-4">
            {project.highlights.slice(0, 3).map((h, i) => (
              <li key={i}>• {h}</li>
            ))}
          </ul>
        )}

        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.techStack.slice(0, detailed ? 6 : 4).map(tech => (
            <span key={tech} className="tag">
              {tech}
            </span>
          ))}
          {project.techStack.length > (detailed ? 6 : 4) && (
            <span className="text-xs text-gray-500">
              +{project.techStack.length - (detailed ? 6 : 4)}
            </span>
          )}
        </div>

        <div className="flex items-center gap-4 text-sm text-gray-500">
          {project.githubUrl && (
            <span className="inline-flex items-center gap-1 hover:text-primary-400">
              <Github size={14} /> 代码
            </span>
          )}
          {project.videoUrl && (
            <span className="inline-flex items-center gap-1 hover:text-primary-400">
              <Play size={14} /> 视频
            </span>
          )}
          {project.demoUrl && (
            <span className="inline-flex items-center gap-1 hover:text-primary-400">
              <ExternalLink size={14} /> Demo
            </span>
          )}
          {project.paperUrl && (
            <span className="inline-flex items-center gap-1 hover:text-primary-400">
              <FileText size={14} /> 论文
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}
