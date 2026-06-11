// Bilibili BV 号转嵌入 URL
export function bilibiliEmbedUrl(bvid: string): string {
  return `//player.bilibili.com/player.html?bvid=${bvid}&autoplay=0&high_quality=1`
}

// YouTube 视频 ID 提取
export function youtubeEmbedUrl(videoId: string): string {
  return `https://www.youtube.com/embed/${videoId}`
}

// 平滑滚动到锚点
export function scrollToSection(id: string) {
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' })
  }
}

// 类名合并
export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ')
}
