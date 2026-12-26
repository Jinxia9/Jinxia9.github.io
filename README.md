# Jinxia9 Personal Homepage

Patina / Mac OS X Aqua 风格的个人主页，已整理为可直接部署到 **GitHub Pages** 的多文件静态站点结构。

## 目录结构

```text
jinxia9-homepage/
├── index.html                    # 主页面结构
├── .nojekyll                     # 禁用 Jekyll，确保静态资源按原路径加载
├── assets/
│   ├── css/
│   │   └── style.css             # 配色变量、窗口样式、日历与响应式布局
│   ├── js/
│   │   └── app.js                # 页面切换、正文阅读、月历日程、音频播放器、站内搜索
│   ├── images/
│   │   ├── hero-jinxia.jpg       # 白色十字绣花体 Jinxia 头图
│   │   ├── avatar.jpg            # 冰蓝弯月珍珠星星头像
│   │   ├── showcase-bondi.jpg    # 展柜封面 1
│   │   ├── showcase-book.jpg     # 展柜封面 2
│   │   └── showcase-cd.jpg       # 展柜封面 3
│   └── audio/
│       └── mujin-no-shima.mp3    # 主页 BGM（無人の島 - TRUE，原始音质）
└── README.md
```

## 部署到 GitHub Pages

1. 在 GitHub 上新建仓库：
   - 如果想使用 `https://jinxia9.github.io/`，将仓库命名为 **`Jinxia9.github.io`**；
   - 如果想使用子路径 `https://jinxia9.github.io/仓库名/`，可任意命名（页面内全部使用相对路径，两种方式都直接兼容）。
2. 将本目录内的所有文件上传并推送到 `main` 分支：
   ```bash
   git init
   git add .
   git commit -m "init: Jinxia9 homepage"
   git branch -M main
   git remote add origin https://github.com/Jinxia9/<你的仓库名>.git
   git push -u origin main
   ```
3. 打开仓库 **Settings → Pages**，在 **Build and deployment** 下选择 **Deploy from a branch** → 分支选 **`main`**、目录选 **`/ (root)`** → **Save**。
4. 等待约 1 分钟，刷新即可访问你的主页。

## 日常修改内容

- **修改随笔与展柜内容**：打开 `assets/js/app.js`，编辑顶部的 `ESSAYS`、`ITEMS` 和 `DEFAULT_CAL_EVENTS` 数组。
- **更换头像或封面**：直接覆盖 `assets/images/` 下对应图片文件（保持同名即可）。
- **更换 BGM**：替换 `assets/audio/mujin-no-shima.mp3`，或在 `index.html` 中修改 `<audio>` 的 `src` 与歌曲标题/歌手文字。
- **关于日历数据**：日程与待办保存在访客浏览器的 `localStorage` 中（纯前端静态站，无需后端数据库）。
