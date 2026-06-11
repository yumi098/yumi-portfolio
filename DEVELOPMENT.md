# 开发指南

## 阶段一：环境搭建（第 1 天）

### 1. 安装 Node.js

```bash
# Ubuntu/Debian
sudo apt install nodejs npm

# macOS
brew install node

# 或用 nvm（推荐）
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
nvm install node
```

确认版本：
```bash
node -v  # >= 18
npm -v   # >= 9
```

### 2. 初始化项目

```bash
cd yumi-portfolio
npm install   # 安装依赖
```

### 3. 启动开发服务器

```bash
npm run dev
```

浏览器访问 `http://localhost:5173`，你应该看到一个深色主题的首页。

## 阶段二：填充内容（第 2-4 天）

### 1. 修改个人信息

打开 `src/data/profile.ts`，把所有 `XXX`、`yourname`、`you@email.com` 替换为你的真实信息。

### 2. 准备项目素材

按以下结构准备：

```
public/
├── images/
│   ├── avatar.jpg           # 头像（400x400）
│   └── projects/
│       ├── slam-cover.jpg    # 封面图（1280x720）
│       ├── detection-cover.jpg
│       └── ...
└── resume.pdf                # 简历 PDF
```

**封面图建议**：
- 用 Faststone Capture / Snipaste 截图
- 标注关键结果（如精度数字、轨迹图）
- 16:9 比例最佳

### 3. 添加项目

在 `src/data/projects.ts` 中，按现有格式添加你的项目。

**撰写技巧**（针对机器人视觉岗位）：

```ts
{
  title: '基于 XXX 的 YYY 系统',
  shortDescription: '在 XXX 平台实现 XXX，解决 XXX 问题',
  fullDescription: `
    本项目针对 [场景/痛点]，提出了 [方案]。
    主要工作：
    1. [模块 1]：...
    2. [模块 2]：...
    3. [工程化]：...
  `,
  highlights: [
    '定位精度提升 X%（基线 Y → 当前 Z）',
    '运行速度 30 FPS（Jetson Xavier）',
    '已在 XXX 场景实际部署 X 个月',
  ],
}
```

### 4. 嵌入视频

**B 站方案**（国内推荐）：
1. 录制 demo 视频（建议 30s-2min，突出核心效果）
2. 上传到 B 站
3. 视频 URL 形如 `https://www.bilibili.com/video/BV1xxxxxxx`
4. 提取 `BV1xxxxxxx` 填到 `bilibiliId`

## 阶段三：打磨上线（第 5-7 天）

### 1. 移动端适配

打开 Chrome DevTools (F12) → 切换到手机视图，检查：
- 文字是否清晰可读
- 按钮是否可点
- 图片是否变形

如需调整，编辑对应组件的 Tailwind 类：
- `md:` 前缀表示 ≥768px
- `lg:` 前缀表示 ≥1024px

### 2. 性能优化

```bash
npm run build
```

查看 `dist/` 体积：
- 总大小应 < 1MB（不含图片）
- 单个 JS chunk 应 < 200KB

### 3. SEO 基础

编辑 `index.html`：
- `<title>` 设置为「你的名字 - 机器人视觉算法工程师」
- `<meta name="description">` 写一句 100 字内的简介
- 提交到 Google Search Console

### 4. 部署到 Vercel

**最快方式**（5 分钟）：

```bash
# 1. 安装 Vercel CLI
npm i -g vercel

# 2. 登录
vercel login

# 3. 部署
cd yumi-portfolio
vercel --prod
```

按提示选择：
- Set up and deploy? `Y`
- Which scope? 选你的账号
- Link to existing project? `N`
- Project name? 随便起，如 `yumi-portfolio`
- In which directory is your code located? `./`
- Override settings? `N`

部署完成后会得到一个 `xxx.vercel.app` 的域名。

**GitHub 自动部署**（推荐）：

1. 把项目推送到 GitHub
2. 访问 https://vercel.com/new
3. Import 你的仓库
4. 点击 Deploy
5. 之后 `git push` 自动部署

### 5. 自定义域名（可选）

1. 购买域名（推荐：`yourname.com`）
   - 国外：Namecheap、Porkbun
   - 国内：阿里云、腾讯云

2. 在 Vercel 后台 → Settings → Domains 添加域名

3. 在域名服务商配置 DNS：
   ```
   类型    名称    值
   A       @       76.76.21.21
   CNAME   www     cname.vercel-dns.com
   ```

4. 等待 DNS 生效（5-30 分钟）

## 阶段四：持续运营（长期）

### 1. 写博客

博客能极大提升个人品牌。建议主题：
- SLAM 算法原理剖析
- 工程踩坑记录
- 论文精读笔记

可以用 Notion 写，然后同步到网站（需用 `@notionhq/client`）。

### 2. 收集反馈

- 用 Plausible/Umami 做访问统计
- 关注哪些项目被点开最多
- 询问投递反馈

### 3. 迭代更新

每完成一个项目，10 分钟内更新网站：
1. 封面图
2. 项目描述
3. 关键成果

保持内容新鲜。

## 常见任务速查

| 任务 | 命令 |
|------|------|
| 启动开发 | `npm run dev` |
| 构建 | `npm run build` |
| 本地预览构建 | `npm run preview` |
| 类型检查 | `npx tsc --noEmit` |
| 清理缓存 | `rm -rf node_modules dist && npm install` |
| 部署到 Vercel | `vercel --prod` |
| 部署到 GitHub Pages | `npm run deploy` |

## 调试技巧

**前端调试**：
- Chrome DevTools (F12)
- React DevTools 扩展

**样式调试**：
- Tailwind CSS IntelliSense 插件（VSCode）
- 写 class 时有自动补全

**网络调试**：
- Network 标签查看资源加载
- 视频是否被 CDN 缓存

**TypeScript 报错**：
- 类型错误会阻止 build
- 鼠标悬停看类型提示
- VSCode 自动显示

## 推荐工具

- **编辑器**：VSCode
- **必备插件**：
  - Tailwind CSS IntelliSense
  - ES7+ React/Redux/React-Native snippets
  - Prettier
  - ESLint
- **截图标注**：Snipaste
- **录屏**：OBS Studio（demo 视频）
- **GIF 制作**：ScreenToGif

## 进阶路线

| 周次 | 任务 |
|------|------|
| Week 1 | 基础版本上线 |
| Week 2 | 添加 2 个新项目 + 移动端优化 |
| Week 3 | 写 2-3 篇技术博客 |
| Week 4 | 添加 Giscus 评论 + 访问统计 |
| Week 5+ | 持续更新内容 |

---

🎉 祝你求职顺利！有具体问题随时问我。
