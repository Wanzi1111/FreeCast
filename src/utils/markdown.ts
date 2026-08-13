/**
 * 将项目记录中使用的轻量 Markdown 子集转换为 HTML。
 * 支持：## 标题、- 列表项（含 **加粗**）、空行分段。
 */
export function renderMarkdown(text: string): string {
  return text
    .replace(/^## (.+)$/gm, '<h3>$1</h3>')
    .replace(/^- \*\*(.+?)\*\*：(.+)$/gm, '<li><strong>$1</strong>：$2</li>')
    .replace(/^- \*\*(.+?)\*\*(.+)$/gm, '<li><strong>$1</strong>$2</li>')
    .replace(/^- (.+)$/gm, '<li>$1</li>')
    .replace(/(<li>.*<\/li>\n?)+/g, '<ul>$&</ul>')
    .replace(/\n\n/g, '<br/>')
}
