import { Briefcase, GraduationCap, Mail, Github, Linkedin, Download } from 'lucide-react'
import { profile, experiences, education, skills } from '../data/profile'
import SkillBar from '../components/SkillBar'

export default function About() {
  return (
    <div className="pt-24 pb-16">
      <div className="container-page max-w-4xl">
        {/* 标题 */}
        <h1 className="section-title">关于我</h1>

        {/* 个人介绍 */}
        <section className="mb-16">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <img
              src={profile.avatar}
              alt={profile.name}
              className="w-32 h-32 rounded-full border-2 border-primary-500 object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none'
              }}
            />
            <div className="flex-1">
              <h2 className="text-2xl font-bold mb-2">{profile.name}</h2>
              <p className="text-primary-400 mb-4">{profile.title}</p>
              <p className="text-gray-300 leading-relaxed mb-6 whitespace-pre-line">
                {profile.bio}
              </p>
              <div className="flex flex-wrap gap-3">
                <a href={`mailto:${profile.email}`} className="btn-primary text-sm py-2 inline-flex items-center gap-2">
                  <Mail size={14} /> 邮箱
                </a>
                <a href={profile.resume} className="btn-outline text-sm py-2 inline-flex items-center gap-2">
                  <Download size={14} /> 简历
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline text-sm py-2 inline-flex items-center gap-2"
                >
                  <Github size={14} /> GitHub
                </a>
                {profile.linkedin && (
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline text-sm py-2 inline-flex items-center gap-2"
                  >
                    <Linkedin size={14} /> LinkedIn
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* 工作经历 */}
        <section className="mb-16">
          <div className="flex items-center gap-2 mb-6">
            <Briefcase className="text-primary-400" size={20} />
            <h2 className="text-2xl font-semibold">工作经历</h2>
          </div>
          <div className="space-y-6">
            {experiences.map(exp => (
              <div
                key={exp.id}
                className="p-6 bg-dark-900 rounded-xl border border-dark-800"
              >
                <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                  <div>
                    <h3 className="text-lg font-semibold">{exp.role}</h3>
                    <p className="text-primary-400">{exp.company}</p>
                  </div>
                  <div className="text-sm text-gray-500 text-right">
                    <div>{exp.duration}</div>
                    {exp.location && <div>{exp.location}</div>}
                  </div>
                </div>
                <ul className="space-y-1.5 mb-4">
                  {exp.description.map((d, i) => (
                    <li key={i} className="text-sm text-gray-400 flex gap-2">
                      <span className="text-primary-400">•</span>
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-1.5">
                  {exp.techStack.map(t => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 教育背景 */}
        <section className="mb-16">
          <div className="flex items-center gap-2 mb-6">
            <GraduationCap className="text-primary-400" size={20} />
            <h2 className="text-2xl font-semibold">教育背景</h2>
          </div>
          <div className="space-y-4">
            {education.map((edu, i) => (
              <div
                key={i}
                className="p-6 bg-dark-900 rounded-xl border border-dark-800"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-semibold">{edu.school}</h3>
                    <p className="text-primary-400">
                      {edu.degree} · {edu.major}
                    </p>
                  </div>
                  <span className="text-sm text-gray-500">{edu.duration}</span>
                </div>
                {edu.description && (
                  <p className="text-sm text-gray-400 mt-2">{edu.description}</p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* 技能 */}
        <section>
          <h2 className="text-2xl font-semibold mb-6">技能栈</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {skills.map(skillGroup => (
              <div
                key={skillGroup.category}
                className="p-6 bg-dark-900 rounded-xl border border-dark-800"
              >
                <h3 className="text-sm font-semibold text-primary-400 mb-4 uppercase tracking-wider">
                  {skillGroup.category}
                </h3>
                <div className="space-y-3">
                  {skillGroup.items.map(s => (
                    <SkillBar key={s.name} name={s.name} level={s.level} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
