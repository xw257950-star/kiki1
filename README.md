# KIKI · 穿搭灵感与衣橱助手

## 部署到 GitHub Pages
1. 解压，将本目录内的所有网页以及 css、js、assets 目录、.nojekyll 一起提交到仓库。index.html 放在仓库根目录。
2. 在 Settings → Pages 中选择 Deploy from a branch，指定 main 和 /(root)，保存。
3. 发布完成后打开 Pages 显示的 Visit site 地址。无需构建或 API 密钥。

## 本地预览
在 index.html 所在目录运行：
```sh
python -m http.server 8000
```
浏览 http://localhost:8000/ 。页面通过同源 HTTP 加载共享界面，请使用静态服务器预览。

## 页面
- `index.html` — 欢迎
- `style.html` — 风格偏好
- `body.html` — 身材偏好
- `login.html` — 本机档案
- `discover.html` — 发现
- `wardrobe.html` — 我的衣橱
- `community.html` — 社区
- `profile.html` — 我的
- `detail.html` — 穿搭详情
- `outfit.html` — 创建搭配
- `records.html` — 穿搭记录
- `entry.html` — 录入单品
- `workspace.html` — 穿搭工作台

## 代码与素材
- css/layout.css 为基础视觉与页面布局，css/app.css 为交互组件与响应式样式。
- js/bootstrap.js 装载各页面的界面，js/core.js 处理路由、开屏动画和内置穿搭素材，js/app.js 管理衣橱、搭配、社区和本机保存，js/start.js 处理首页与直达入口。
- assets/ 包含原项目全部图片。图片引用从 HTML 所在目录解析；界面图标保留 SVG 矢量，CSS 纹理使用 ../assets/ 相对路径。
- 原版 Google Fonts 链接保留，网络不可用时使用系统字体。
- 衣橱、昵称、社区发布和收藏保存在当前浏览器的 localStorage。打开新域名需重新建立本机档案。

完整的逐文件代码块见 docs/SOURCE.md。
