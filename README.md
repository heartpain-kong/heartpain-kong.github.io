# 秦弘杰的个人站点

静态站点（纯 HTML/CSS，无构建工具），用于求职展示与博客。

## 本地预览

```bash
cd portfolio-site
python -m http.server 8000
# 打开 http://localhost:8000
```

## 发布到 GitHub Pages

1. 在 GitHub 新建仓库 `heartpain-kong.github.io`（与用户名同名，即用户主页站点）。
2. 推送本目录内容到该仓库 main 分支：

```bash
cd portfolio-site
git init
git add -A
git commit -m "init: portfolio site"
git remote add origin https://github.com/heartpain-kong/heartpain-kong.github.io.git
git push -u origin main
```

3. 稍后访问 https://heartpain-kong.github.io 即可。

## 结构

```
index.html        首页（精选项目 + 最近文章）
projects.html     项目页（5 段视频，实机/仿真均有标注，1 倍速）
blog/index.html   博客列表
blog/himloco-sim2real-notes.html   首篇文章：HIMLoco Sim2Real 工程笔记
about.html        关于（技能栈 / 荣誉 / 联系方式）
assets/video/     网页版视频（全部 H.264 编码，浏览器通吃）
assets/img/       视频海报帧
assets/css/       样式
```

## 注意

- 视频总体积约 54 MB，GitHub Pages 限额（仓库 1 GB / 单文件 100 MB / 月流量 100 GB）内绰绰有余。
- `assets/video/sim2real-lgdog.mp4` 由 iPhone HDR 素材转出：旋转 90° 转正 + HLG→SDR 近似映射 + H.264。
- 简历 PDF 含手机号，默认**未**上传到站点；如需公开请自行放入并加链接。
- 新增博客文章：复制 `blog/himloco-sim2real-notes.html` 改内容，再在 `blog/index.html` 和首页「最近文章」加一行。
