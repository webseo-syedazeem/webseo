/** Text helpers shared by the server and the dashboard editor. */
export function countWords(markdown: string) {
  return markdown.replace(/[#>*_`[\]()!-]/g, " ").split(/\s+/).filter(Boolean).length;
}

export function readingMinutes(markdown: string) {
  return Math.max(1, Math.round(countWords(markdown) / 220));
}
