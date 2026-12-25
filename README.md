# Local SVG Blocks

在 Obsidian 里用 `svg` 代码块画图。源码保留在笔记中，阅读视图直接显示静态图片，无需另存附件。

## 安装

1. 从 [最新发行版](https://github.com/litchiham/obsidian-local-svg-blocks/releases/latest) 下载 `main.js` 和 `manifest.json`。
2. 在你的 Obsidian 仓库下创建 `.obsidian/plugins/local-svg-blocks/`，把两个文件直接放进这个目录。
3. 在「设置 → 第三方插件」中刷新插件列表，启用 **Local SVG Blocks**。

## 试一试

将下面的完整代码块粘贴到笔记，切换到阅读视图。你会看到两个圆点和一条箭头连线。

````markdown
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 80" width="100%">
  <circle cx="36" cy="40" r="16" fill="#0ea5e9"/>
  <path d="M64 40 H172 M162 30 L172 40 L162 50"
        fill="none" stroke="currentColor" stroke-width="3"/>
  <circle cx="204" cy="40" r="16" fill="#22c55e"/>
</svg>
```
````

- 用 `currentColor` 让线条和文字随深浅主题切换。指定的固定颜色保持不变。
- 使用 `width="100%"` 和 `viewBox` 时，显示宽度取视框宽度的 1.5 倍，最大不超过笔记栏宽度。
- 插件在本地生成图片，不需要远程渲染服务。建议使用自包含的 SVG，避免依赖脚本和外部资源。
- 如果看到源码，请确认代码块语言是小写 `svg` 并切换到阅读视图。如果图片加载失败，请检查 XML 标签和特殊字符转义。

已在 Windows 版 Obsidian 1.16.2 的阅读视图验证。其他平台尚未实测。

## English

Render fenced `svg` blocks as images in Obsidian while keeping the source editable in Markdown.
Download both release assets into `.obsidian/plugins/local-svg-blocks/`, refresh Community plugins, and enable **Local SVG Blocks**. Paste the example above into a note and open Reading view. Use `currentColor` for strokes and text that adapt to light and dark themes.
