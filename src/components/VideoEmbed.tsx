import { useState } from 'react'
import { Play } from 'lucide-react'

interface Props {
  bilibiliId?: string
  youtubeId?: string
  videoUrl?: string
  title?: string
}

/**
 * 视频嵌入组件
 * - 优先使用 B 站 ID（国内访问快）
 * - 其次 YouTube ID
 * - 最后使用外部链接
 */
export default function VideoEmbed({ bilibiliId, youtubeId, videoUrl, title }: Props) {
  const [active, setActive] = useState(false)

  if (videoUrl && !bilibiliId && !youtubeId) {
    return (
      <a
        href={videoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-primary inline-flex items-center gap-2"
      >
        <Play size={16} /> 观看演示视频
      </a>
    )
  }

  const embedSrc = bilibiliId
    ? `//player.bilibili.com/player.html?bvid=${bilibiliId}&autoplay=0&high_quality=1`
    : youtubeId
    ? `https://www.youtube.com/embed/${youtubeId}`
    : null

  if (!embedSrc) return null

  return (
    <div className="aspect-video w-full rounded-xl overflow-hidden bg-dark-900 border border-dark-800">
      {active ? (
        <iframe
          src={embedSrc}
          title={title || '演示视频'}
          className="w-full h-full"
          frameBorder="0"
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          onClick={() => setActive(true)}
          className="w-full h-full flex flex-col items-center justify-center gap-3 hover:bg-dark-800 transition"
        >
          <div className="w-16 h-16 rounded-full bg-primary-600 flex items-center justify-center">
            <Play size={28} className="text-white ml-1" />
          </div>
          <span className="text-sm text-gray-400">点击加载视频</span>
        </button>
      )}
    </div>
  )
}
