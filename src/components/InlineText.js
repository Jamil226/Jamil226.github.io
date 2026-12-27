// Renders **bold** and [link text](https://…) from content.js.
import { h } from "vue";

export default function InlineText({ text }) {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\(https?:\/\/[^)\s]+\))/).filter(Boolean).map(part => {
    const bold = part.match(/^\*\*(.+)\*\*$/), link = part.match(/^\[(.+)\]\((.+)\)$/);
    if (bold) return h("b", bold[1]);
    if (link) return h("a", { href: link[2], target: "_blank", rel: "noopener" }, link[1]);
    return part;
  });
}
InlineText.props = ["text"];
