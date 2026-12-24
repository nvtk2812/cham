export const MESSAGE_LIMIT = 240;

// Một emoji ghép hoặc chữ có dấu tổ hợp có thể gồm nhiều mã Unicode.
const graphemes = new Intl.Segmenter('vi', { granularity: 'grapheme' });

export function analyzeMessage(draft: string) {
  const text = draft
    .split(/\r\n?|\n/)
    .map((line) => line.trim())
    .join('\n')
    .trim()
    .replace(/\n{3,}/g, '\n\n');

  let count = 0;
  for (const _ of graphemes.segment(text)) count++;

  const error = count === 0 ? 'empty' : count > MESSAGE_LIMIT ? 'tooLong' : null;
  return { text, count, error };
}
