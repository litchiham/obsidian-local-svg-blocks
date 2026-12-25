const { Plugin } = require("obsidian");

module.exports = class LocalSvgBlocks extends Plugin {
  onload() {
    this.registerMarkdownCodeBlockProcessor("svg", (source, el) => {
      const svg = source.trim();
      const showError = () => {
        el.empty();
        el.createDiv({ text: "SVG 无法显示，请检查源码和 xmlns 属性。" });
        el.createEl("pre", { text: source });
      };
      if (!/^<svg[\s>]/i.test(svg) && !svg.startsWith("<?xml")) {
        showError();
        return;
      }
      const img = el.createEl("img", { attr: { alt: "SVG 示意图" } });
      Object.assign(img.style, {
        display: "block", maxWidth: "100%", height: "auto", margin: "0 auto"
      });
      const box = svg.match(/<svg\b[^>]*\bviewBox\s*=\s*["']([^"']+)["']/i);
      if (box && /<svg\b[^>]*\bwidth\s*=\s*["']100%["']/i.test(svg)) {
        const width = Number(box[1].trim().split(/[\s,]+/)[2]);
        if (width > 0) img.style.width = width * 1.5 + "px";
      }
      img.onerror = showError;
      // Render only as an image. Never inject markup into the note DOM.
      const data = svg.replace(/<svg\b[^>]*>/i, tag =>
        /\sxmlns\s*=/.test(tag) ? tag :
          tag.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"'));
      for (const [mode, color] of [["light", "#242424"], ["dark", "#dadada"]]) {
        img.dataset[mode] = "data:image/svg+xml;charset=utf-8," +
          encodeURIComponent(data.replace(/\bcurrentColor\b/gi, color));
      }
      img.classList.add("local-svg-block-image");
      this.refresh(img);
    });
    this.registerEvent(this.app.workspace.on("css-change", () => {
      document.querySelectorAll("img.local-svg-block-image").forEach(img => this.refresh(img));
    }));
  }

  refresh(img) {
    const dark = img.ownerDocument.body.classList.contains("theme-dark");
    img.src = dark ? img.dataset.dark : img.dataset.light;
  }
};
