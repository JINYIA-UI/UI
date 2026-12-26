function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

/**
 * Lightweight, safe single-pass syntax highlighter for Vue / JS / CSS / shell snippets.
 * Uses placeholders so replacement spans never collide with later regex passes.
 */
export function highlightCode(raw) {
  const text = String(raw ?? '')
  return text
    .split('\n')
    .map((line) => {
      const escaped = escapeHtml(line)
      if (/^\s*\/\//.test(escaped) || /^\s*#/.test(escaped)) {
        return `<span class="tok-comment">${escaped}</span>`
      }

      const tokens = []
      const stash = (cls, match) => {
        const idx = tokens.push(`<span class="${cls}">${match}</span>`) - 1
        return `\u0000${idx}\u0000`
      }

      let out = escaped
        .replace(/('[^']*'|"[^"]*")/g, (m) => stash('tok-str', m))
        .replace(/(&lt;\/?[A-Za-z][A-Za-z0-9-]*)/g, (m) => stash('tok-tag', m))
        .replace(/(\b(?:v-[a-z:-]+|:[a-z-]+|@[a-z.-]+))(?==)/g, (m) => stash('tok-attr', m))
        .replace(/(--[a-z0-9-]+)(?=:)/g, (m) => stash('tok-prop', m))
        .replace(/(#[0-9a-fA-F]{3,8})\b/g, (m) => stash('tok-val', m))
        .replace(/^\s*(npm|pnpm|yarn|npx)\b/g, (m, cmd) => m.replace(cmd, stash('tok-cmd', cmd)))
        .replace(
          /\b(import|from|export|default|const|let|return|function|setup|true|false)\b/g,
          (m) => stash('tok-kw', m),
        )

      out = out.replace(/\u0000(\d+)\u0000/g, (_, idx) => tokens[Number(idx)])
      return out
    })
    .join('\n')
}
