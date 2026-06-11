# 个人作品集网站

> 机器人视觉算法工程师求职作品集 · React + Vite + TypeScript + Tailwind CSS

## 🎯 站点结构

```
首页      →  个人简介 + 精选项目 + 能力概览
项目      →  全部项目列表（可按分类筛选）
项目详情  →  详细介绍 + 视频演示 + 技术栈
关于      →  工作经历 + 教育背景 + 技能栈
```

## 🚀 快速开始

### 1. 安装依赖

```bash
cd yumi-portfolio
npm install
```

### 2. 启动开发服务器

```bash
npm run dev
```

访问 `http://localhost:5173` 即可看到效果。

### 3. 构建生产版本

```bash
npm run build
npm run preview   # 本地预览构建产物
```

构建产物输出到 `dist/` 目录。

## ✏️ 个性化配置

### 1. 修改个人信息

编辑 `src/data/profile.ts`：

```ts
export const profile = {
  name: '你的名字',
  title: '机器人视觉算法工程师',
  email: 'you@email.com',
  github: 'https://github.com/yourname',
  // ... 更多字段
}
```

### 2. 添加/修改项目

编辑 `src/data/projects.ts`：

```ts
{
  id: 'my-project',
  title: '项目标题',
  shortDescription: '一句话简介',
  cover: '/images/projects/my-cover.jpg',
  bilibiliId: 'BV1xxxxxxx',  // B 站视频 ID
  githubUrl: 'https://github.com/...',
  techStack: ['C++', 'OpenCV'],
  highlights: ['关键成果 1', '关键成果 2'],
  featured: true,  // 是否在首页显示
  category: 'slam',
}
```

字段说明：

| 字段 | 必填 | 说明 |
|------|------|------|
| `id` | ✅ | 唯一标识，URL 用 |
| `title` | ✅ | 项目标题 |
| `shortDescription` | ✅ | 卡片用的一句话简介 |
| `fullDescription` | ✅ | 详情页长描述（支持换行）|
| `cover` | ✅ | 封面图路径（public/ 下的相对路径）|
| `category` | ✅ | `slam` / `detection` / `segmentation` / `calibration` / `optimization` / `other` |
| `techStack` | ✅ | 字符串数组 |
| `bilibiliId` | ❌ | B 站视频 BV 号 |
| `youtubeId` | ❌ | YouTube 视频 ID |
| `videoUrl` | ❌ | 其他视频链接 |
| `githubUrl` | ❌ | GitHub 仓库 |
| `demoUrl` | ❌ | 在线 Demo |
| `paperUrl` | ❌ | 论文 PDF 链接 |
| `highlights` | ❌ | 关键成果列表 |
| `featured` | ❌ | 是否精选（首页显示）|
| `role` | ❌ | 你的角色 |
| `duration` | ❌ | 项目时间 |
| `date` | ✅ | 日期字符串 |

### 3. 添加项目图片

1. 把图片放到 `public/images/projects/`，例如 `slam-cover.jpg`
2. 在 `projects.ts` 中将 `cover` 字段填上对应的路径
3. **建议**：封面图 1280×720，文件 < 500KB

### 4. 嵌入视频

**B 站（推荐，国内访问快）**：
1. 在 B 站上传演示视频
2. 视频 URL 形如 `https://www.bilibili.com/video/BV1xxxxxxx`
3. 提取 `BV1xxxxxxx` 部分填到 `bilibiliId`

**YouTube**：
1. 上传到 YouTube
2. 视频 URL 形如 `https://www.youtube.com/watch?v=xxxxxxxxxxx`
3. 提取 `xxxxxxxxxxx` 填到 `youtubeId`

### 5. 修改工作经历 & 教育背景

编辑 `src/data/profile.ts` 中的 `experiences` 和 `education` 数组。

### 6. 修改技能等级

编辑 `src/data/profile.ts` 中的 `skills`，`level` 取值 1-5。

## 🎨 主题定制

### 修改主色调

编辑 `tailwind.config.js`：

```js
colors: {
  primary: {
    500: '#3b82f6',  // 主色
    // ... 改为你喜欢的颜色
  },
}
```

推荐配色（机器人/科技风）：
- 蓝色：`#3b82f6`（默认）
- 青色：`#06b6d4`
- 紫色：`#8b5cf6`
- 绿色：`#10b981`

### 修改暗色背景

编辑 `tailwind.config.js` 中的 `dark` 色阶：

```js
dark: {
  950: '#020617',  // 最深背景
  900: '#0f172a',  // 卡片背景
  800: '#1e293b',  // 边框
}
```

## 📦 部署

### 方式一：Vercel（推荐）

1. 把代码 push 到 GitHub
2. 访问 [vercel.com](https://vercel.com)，用 GitHub 登录
3. Import 你的仓库 → Deploy
4. 之后 `git push` 即自动部署

免费额度：个人项目完全够用。

### 方式二：GitHub Pages

1. 编辑 `package.json`，添加：
   ```json
   "homepage": "https://yourname.github.io"
   ```

2. 安装 gh-pages：
   ```bash
   npm install -D gh-pages
   ```

3. 添加部署脚本到 `package.json`：
   ```json
   "scripts": {
     "deploy": "gh-pages -d dist"
   }
   ```

4. 修改 `vite.config.ts`：
   ```ts
   base: '/repo-name/',  // 仓库名
   ```

5. 部署：
   ```bash
   npm run build
   npm run deploy
   ```

### 方式三：Netlify

类似 Vercel，拖拽 `dist/` 目录到 [netlify.com](https://netlify.com) 即可。

## 🌐 自定义域名

部署到 Vercel/Netlify 后，在后台 → Domains 添加你的域名（如 `yourname.com`）。

DNS 配置：
- A 记录：`76.76.21.21`（Vercel）
- CNAME：`cname.vercel-dns.com`（子域名）

## 📁 目录结构

```
yumi-portfolio/
├── public/              # 静态资源（图片、简历 PDF 等）
│   ├── images/
│   │   └── projects/    # 项目封面图
│   └── videos/          # 本地视频（建议用外链）
├── src/
│   ├── components/      # 通用组件
│   │   ├── Navbar.tsx   # 导航栏
│   │   ├── Hero.tsx     # 首页首屏
│   │   ├── ProjectCard.tsx
│   │   ├── VideoEmbed.tsx
│   │   ├── SkillBar.tsx
│   │   └── Footer.tsx
│   ├── pages/           # 页面
│   │   ├── Home.tsx
│   │   ├── Projects.tsx
│   │   ├── ProjectDetail.tsx
│   │   └── About.tsx
│   ├── data/            # 数据配置
│   │   ├── profile.ts   # 个人信息
│   │   └── projects.ts  # 项目列表
│   ├── lib/             # 工具函数
│   │   ├── types.ts
│   │   └── utils.ts
│   ├── App.tsx          # 路由
│   ├── main.tsx         # 入口
│   └── index.css        # 全局样式
├── tailwind.config.js
├── vite.config.ts
└── package.json
```

## 💡 进阶建议

### 添加博客

推荐用 Contentlayer + MDX：
- `npm install contentlayer @next/contentlayer`
- 在 `content/posts/*.mdx` 写文章
- 自动生成文章列表页

### 添加评论

推荐 Giscus（基于 GitHub Issues，免费）：
- 在 https://giscus.app/ 配置
- 在文章详情页嵌入

### SEO 优化

- 每个页面用 `react-helmet-async` 设置 `<title>` 和 `<meta>`
- 提交 sitemap 到 Google Search Console
- 添加 `robots.txt`

### 访问统计

- Vercel Analytics（免费、自动启用）
- Google Analytics 4

### 国际化（中英双语）

- `npm install react-i18next i18next`
- 在 `src/locales/` 维护中英文字典
- 顶部加语言切换按钮

## 🐛 常见问题

**Q: 图片显示不出来？**
A: 确认图片在 `public/` 目录下，路径以 `/` 开头（如 `/images/projects/foo.jpg`）。

**Q: B 站视频无法播放？**
A: 确认 `bilibiliId` 填写正确（`BV` 开头的完整 ID），视频没有被锁定。

**Q: 部署后样式丢失？**
A: 如果用 GitHub Pages，需要在 `vite.config.ts` 设置 `base: '/repo-name/'`。

**Q: 路由刷新 404？**
A: 已经在 `vercel.json` 配置了 SPA 重写规则。其他平台需要单独配置。

**Q: 想加新页面？**
A: 在 `src/pages/` 创建新组件，然后在 `src/App.tsx` 注册路由。

## 📝 License

MIT
