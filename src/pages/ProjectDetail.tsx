import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Github, ExternalLink, FileText, Calendar, User } from 'lucide-react'
import { getProjectById } from '../data/projects'
import VideoEmbed from '../components/VideoEmbed'

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>()
  const project = id ? getProjectById(id) : undefined

  if (!project) {
    return (
      <div className="pt-32 pb-16 container-page text-center">
        <h1 className="text-4xl font-bold mb-4">项目未找到</h1>
        <Link to="/projects" className="text-primary-400 hover:underline">
          返回项目列表
        </Link>
      </div>
    )
  }

  return (
    <article className="pt-24 pb-16">
      <div className="container-page max-w-4xl">
        {/* 返回 */}
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-primary-400 mb-6"
        >
          <ArrowLeft size={16} /> 返回项目列表
        </Link>

        {/* 标题区 */}
        <header className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{project.title}</h1>
          <p className="text-lg text-gray-400 mb-6">{project.shortDescription}</p>

          <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-6">
            {project.role && (
              <span className="inline-flex items-center gap-1.5">
                <User size={14} /> {project.role}
              </span>
            )}
            {project.duration && (
              <span className="inline-flex items-center gap-1.5">
                <Calendar size={14} /> {project.duration}
              </span>
            )}
          </div>

          <div className="flex flex-wrap gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline inline-flex items-center gap-2 text-sm py-2"
              >
                <Github size={16} /> 查看代码
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline inline-flex items-center gap-2 text-sm py-2"
              >
                <ExternalLink size={16} /> 在线 Demo
              </a>
            )}
            {project.paperUrl && (
              <a
                href={project.paperUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline inline-flex items-center gap-2 text-sm py-2"
              >
                <FileText size={16} /> 论文
              </a>
            )}
          </div>
        </header>

        {/* 封面图 */}
        {project.cover && (
          <img
            src={project.cover}
            alt={project.title}
            className="w-full rounded-xl mb-8 border border-dark-800"
          />
        )}

        {/* 视频 */}
        {(project.bilibiliId || project.youtubeId || project.videoUrl) && (
          <div className="mb-12">
            <h2 className="text-2xl font-semibold mb-4">演示视频</h2>
            <VideoEmbed
              bilibiliId={project.bilibiliId}
              youtubeId={project.youtubeId}
              videoUrl={project.videoUrl}
              title={project.title}
            />
          </div>
        )}

        {/* 详细介绍 */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4">项目介绍</h2>
          <div className="prose prose-invert max-w-none text-gray-300 leading-relaxed whitespace-pre-line">
            {project.fullDescription}
          </div>
        </section>

        {/* 关键成果 */}
        {project.highlights && project.highlights.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4">关键成果</h2>
            <ul className="space-y-2">
              {project.highlights.map((h, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 p-3 bg-dark-900 rounded-lg border border-dark-800"
                >
                  <span className="text-primary-400 mt-0.5">▸</span>
                  <span className="text-gray-300">{h}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* 技术栈 */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4">技术栈</h2>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map(tech => (
              <span
                key={tech}
                className="px-3 py-1.5 bg-dark-900 border border-dark-800 rounded-lg text-sm text-primary-400 font-mono"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>
      </div>
    </article>
  )
}
