export function sanitizeText(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

export function richText(text) {
  return text
    .replace(/\*(.*?)\*/g, "<em>$1</em>")
    .replace(/\r\n|\r|\n/g, "<br />");
}

export function toRichTextHtml(text) {
  return { __html: richText(sanitizeText(text)) };
}
