export function richText(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replace(/\*(.*?)\*/g, "<em>$1</em>")
    .replace(/\r\n|\r|\n/g, "<br />");
}
