import { motion } from 'framer-motion'
import { ArrowRight, Github, Mail, MapPin } from 'lucide-react'
import { profile } from '../data/profile'

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
      {/* 背景装饰 */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary-800/20 rounded-full blur-3xl" />
      </div>

      <div className="container-page text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-dark-900 border border-dark-800 mb-6">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-sm text-gray-400">正在求职 · 期待新机会</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            你好，我是 <span className="text-primary-400">{profile.name}</span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-300 mb-4">{profile.title}</p>
          <p className="text-base md:text-lg text-gray-400 max-w-2xl mx-auto mb-8">
            {profile.tagline}
          </p>

          <div className="flex items-center justify-center gap-2 text-sm text-gray-500 mb-8">
            <MapPin size={14} />
            <span>{profile.location}</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="/projects"
              className="btn-primary inline-flex items-center gap-2"
            >
              查看项目 <ArrowRight size={16} />
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="btn-outline inline-flex items-center gap-2"
            >
              <Mail size={16} /> 联系我
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline inline-flex items-center gap-2"
            >
              <Github size={16} /> GitHub
            </a>
          </div>
        </motion.div>

        {/* 滚动提示 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-gray-600 rounded-full flex justify-center pt-2">
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-2 bg-primary-400 rounded-full"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
