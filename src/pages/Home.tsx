import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles } from 'lucide-react'
import Hero from '../components/Hero'
import ProjectCard from '../components/ProjectCard'
import { getFeaturedProjects } from '../data/projects'
import { profile } from '../data/profile'

export default function Home() {
  const featured = getFeaturedProjects()

  return (
    <>
      <Hero />

      {/* 精选项目 */}
      <section className="py-20">
        <div className="container-page">
          <div className="flex items-end justify-between mb-12">
            <div>
              <div className="inline-flex items-center gap-2 text-primary-400 text-sm mb-2">
                <Sparkles size={16} />
                <span>FEATURED WORK</span>
              </div>
              <h2 className="section-title">精选项目</h2>
              <p className="section-subtitle">展示在 SLAM、3D 视觉、多传感器融合方向的代表性工作</p>
            </div>
            <Link
              to="/projects"
              className="hidden md:inline-flex items-center gap-2 text-primary-400 hover:text-primary-300"
            >
              查看全部 <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {featured.map(p => (
              <ProjectCard key={p.id} project={p} detailed />
            ))}
          </div>

          <div className="mt-8 text-center md:hidden">
            <Link to="/projects" className="btn-outline inline-flex items-center gap-2">
              查看全部项目 <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* 能力概览 */}
      <section className="py-20 bg-dark-900/50">
        <div className="container-page">
          <h2 className="section-title">我能做什么</h2>
          <p className="section-subtitle">{profile.tagline}</p>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'SLAM / 定位',
                desc: '视觉、视觉惯性、激光 SLAM 系统研发与工程化部署',
                tags: ['ORB-SLAM3', 'VINS-Fusion', 'LIO-SAM'],
              },
              {
                title: '3D 视觉',
                desc: '点云处理、3D 目标检测、稠密建图与三维重建',
                tags: ['PCL', 'Open3D', 'PointNet++'],
              },
              {
                title: '多传感器融合',
                desc: 'LiDAR / Camera / IMU / Wheel Odom 时间同步与融合',
                tags: ['标定', 'EKF', '因子图'],
              },
            ].map(item => (
              <div
                key={item.title}
                className="p-6 bg-dark-950 rounded-xl border border-dark-800 hover:border-primary-500/50 transition"
              >
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-gray-400 mb-4">{item.desc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {item.tags.map(t => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
