import { useState, useMemo } from 'react'
import ProjectCard from '../components/ProjectCard'
import { projects } from '../data/projects'
import { cn } from '../lib/utils'

const categories = [
  { key: 'all', label: '全部' },
  { key: 'slam', label: 'SLAM' },
  { key: 'detection', label: '3D 检测' },
  { key: 'calibration', label: '标定' },
  { key: 'other', label: '其他' },
]

export default function Projects() {
  const [active, setActive] = useState('all')

  const filtered = useMemo(() => {
    if (active === 'all') return projects
    return projects.filter(p => p.category === active)
  }, [active])

  return (
    <div className="pt-24 pb-16">
      <div className="container-page">
        <h1 className="section-title">项目经历</h1>
        <p className="section-subtitle">
          共 {projects.length} 个项目，覆盖 SLAM、3D 视觉、传感器标定与融合方向
        </p>

        {/* 分类筛选 */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map(c => (
            <button
              key={c.key}
              onClick={() => setActive(c.key)}
              className={cn(
                'px-4 py-2 rounded-lg text-sm transition',
                active === c.key
                  ? 'bg-primary-600 text-white'
                  : 'bg-dark-900 text-gray-400 hover:text-white border border-dark-800'
              )}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* 项目列表 */}
        {filtered.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-6">
            {filtered.map(p => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500 py-12">该分类下暂无项目</p>
        )}
      </div>
    </div>
  )
}
