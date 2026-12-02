export function sanitizeText(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

export function richText(text) {
  return sanitizeText(text)
    .replace(/\*(.*?)\*/g, "<em>$1</em>")
    .replace(/\r\n|\r|\n/g, "<br />");
}
