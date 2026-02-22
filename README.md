# 个人主页 | Personal Page

一个简约现代的个人主页/链接页面，类似于 fanme.link 风格。

![预览图](https://via.placeholder.com/600x800/1a1a2e/6366f1?text=Personal+Page+Preview)

## ✨ 功能特点

- 🎨 **现代设计** - 简约深色主题，毛玻璃效果
- 📱 **完全响应式** - 适配所有设备尺寸
- 🎬 **平滑动画** - 粒子背景动画、视差效果、过渡动画
- 🔗 **链接卡片** - 类似 Linktree 的链接按钮
- 🌙 **暗色模式** - 自动适配系统主题
- ⚡ **高性能** - 优化的动画和加载性能
- 🔧 **易定制** - 清晰的文件结构，轻松修改

## 🚀 快速开始

### 1. 基本使用

直接在浏览器中打开 `index.html` 文件即可预览：

```bash
# 在浏览器中打开
open index.html
# 或双击 index.html 文件
```

### 2. 本地服务器（推荐）

使用 Python：

```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

然后访问 `http://localhost:8000`

## 📝 自定义指南

### 修改个人信息

在 `index.html` 中找到并修改以下内容：

```html
<!-- 用户名 -->
<h1 class="username" id="username">你的名字</h1>

<!-- 个人简介 -->
<p class="bio" id="bio">这里是你的个人简介，简单介绍一下自己...</p>
```

### 添加头像

在 `index.html` 中的头像区域替换为你的图片：

```html
<div class="avatar" id="avatar">
    <img src="your-avatar.jpg" alt="头像">
</div>
```

然后在 CSS 中显示图片（`style.css`）：

```css
.avatar img {
    display: block; /* 改为 block */
}
.avatar-placeholder {
    display: none; /* 隐藏占位符 */
}
```

### 添加顶部背景

在 `index.html` 中找到顶部背景区域：

```html
<div class="hero-background" id="heroBackground">
    <!-- 背景图片将放在这里 -->
</div>
```

添加背景图片：

```html
<div class="hero-background" id="heroBackground" style="background-image: url('your-background.jpg'); background-size: cover;">
    <div class="hero-overlay"></div>
</div>
```

或在 CSS 中修改（`style.css`）：

```css
.hero-background {
    background: url('your-background.jpg') center/cover no-repeat;
}
```

### 修改链接按钮

在 `index.html` 中修改或添加链接：

```html
<a href="https://your-link.com" class="link-button">
    <i class="fab fa-icon-name"></i>
    <span>按钮文字</span>
</a>
```

### 可用的图标

使用 [Font Awesome](https://fontawesome.com/icons) 图标库：

- GitHub: `fab fa-github`
- Twitter/X: `fab fa-twitter`
- Instagram: `fab fa-instagram`
- 邮箱: `fas fa-envelope`
- 网站: `fas fa-globe`
- Discord: `fab fa-discord`
- 微信: `fab fa-weixin`
- QQ: `fab fa-qq`
- 微博: `fab fa-weibo`
- Bilibili: `fab fa-bilibili`
- Telegram: `fab fa-telegram`
- YouTube: `fab fa-youtube`
- LinkedIn: `fab fa-linkedin`
- 更多图标请访问 [Font Awesome 图库](https://fontawesome.com/icons)

### 修改颜色主题

在 `style.css` 的 `:root` 中修改颜色变量：

```css
:root {
    --primary-color: #6366f1;      /* 主色调 */
    --primary-hover: #4f46e5;      /* 悬停颜色 */
    --background-dark: #0f0f23;   /* 背景色 */
    --text-primary: #ffffff;      /* 主文字颜色 */
    --text-secondary: #a1a1aa;    /* 次要文字颜色 */
}
```

### 添加更多链接

1. 在 `index.html` 的 `.links-section` 中添加新的链接：

```html
<a href="#" class="link-button">
    <i class="fab fa-new-icon"></i>
    <span>新链接</span>
</a>
```

2. 如需自定义颜色，在 `style.css` 中添加：

```css
.link-button:nth-child(7):hover {
    border-color: #your-color;
}
```

## 📁 文件结构

```
小样/
├── index.html      # 主页面文件
├── style.css       # 样式文件
├── script.js       # JavaScript 交互脚本
└── README.md       # 说明文档
```

## 🎨 样式定制

### 按钮样式

```css
.link-button {
    padding: 16px 24px;      /* 内边距 */
    border-radius: 16px;     /* 圆角大小 */
    font-size: 1rem;         /* 字体大小 */
}
```

### 头像样式

```css
.avatar {
    width: 130px;            /* 头像宽度 */
    height: 130px;           /* 头像高度 */
    border-radius: 50%;      /* 圆形 */
}
```

### 背景动画

在 `script.js` 中可以调整：

- 粒子数量
- 粒子大小和速度
- 连线距离
- 动画速度

## 📱 响应式断点

- **大屏设备** (> 768px): 默认样式
- **平板设备** (480px - 768px): 调整间距和字体大小
- **手机设备** (< 480px): 最小化布局

## 🔧 高级定制

### 禁用背景动画

在 `script.js` 中注释掉 `initBackgroundAnimation()` 调用：

```javascript
document.addEventListener('DOMContentLoaded', function() {
    initLoading();
    // initBackgroundAnimation(); // 注释这行
    initBackToTop();
    initLinkButtons();
    initParallaxEffect();
});
```

### 添加自定义动画

可以在 `script.js` 中添加自己的 JavaScript 代码。

### 添加统计代码

在 `index.html` 的 `</body>` 前添加：

```html
<!-- Google Analytics 或其他统计代码 -->
<script>
    // 你的统计代码
</script>
```

## 🌐 浏览器支持

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+
- iOS Safari 13+
- Android Chrome 80+

## 📄 许可证

MIT License - 随意使用和修改

## 🙏 致谢

- [Font Awesome](https://fontawesome.com/) - 图标库
- [Unsplash](https://unsplash.com/) - 背景图片资源
- [Google Fonts](https://fonts.google.com/) - 字体资源

## 📧 联系

如有问题或建议，请提 Issue 或联系作者。

---

**Made with ❤️**
