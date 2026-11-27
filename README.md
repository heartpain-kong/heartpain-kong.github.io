# heartpain 的个人站点

静态站点（纯 HTML/CSS/JS，无构建工具），用于求职展示与博客。
线上地址：https://heartpain-kong.github.io

## 致谢

首页基于 [lain-ego0/lain-ego0.github.io](https://github.com/lain-ego0/lain-ego0.github.io) 的开源单页模板改造（数据驱动 + 中英双语 + 明暗主题），项目、文章、时间轴、技术栈内容均为本人原创，配置在 `assets/js/main.js` 与 `lang/*.json`。

## 本地预览

```bash
cd portfolio-site
python -m http.server 8000
# 打开 http://localhost:8000
```

语言包通过 fetch 加载，必须用 HTTP 访问，不能直接双击 index.html。

## 结构

```
index.html            单页首页（项目卡片 / 文章 / 时间轴 / 技术栈，明暗主题 + 中英切换）
assets/css/home.css   首页样式（模板改造版）
assets/css/style.css  子页样式（项目视频页、博客沿用）
assets/js/main.js     内容数据：PROJECTS / DOCUMENTS / TIMELINE_EVENTS / TECH_STACK / CONTACT_LINKS
assets/js/i18n.js     双语加载（默认中文）
lang/zh.json          中文语言包
lang/en.json          英文语言包
projects.html         项目视频详情页（5 段视频，实机/仿真标注，1 倍速）
blog/                 博客（首篇：HIMLoco Sim2Real 工程笔记）
assets/video/         网页版视频（H.264 编码）
assets/img/           视频海报帧
assets/images/        头像
```

## 修改内容

- 加项目：改 `assets/js/main.js` 的 `PROJECTS` 数组 + 两个语言包的 `projects.itemN.*`。
- 加文章：改 `DOCUMENTS` 数组 + 语言包 `documents.*`；文章页放 `blog/`。
- 加经历：改 `TIMELINE_EVENTS` + 语言包 `timeline.eventN.*`。

## 注意

- 视频总体积约 54 MB，GitHub Pages 限额内没问题。
- `assets/video/infantry.mp4`、`sim2real-lgdog.mp4` 由 iPhone HDR 素材转出：旋转转正 + HLG→SDR 近似映射 + H.264。
- 简历 PDF 含手机号，默认**未**上传到站点。
