import type { Yazi } from './yazilar';

/** Büyük/küçük harf ve aksan farklarını yok sayar: "Hikâyesi" → "hikayesi". */
export function fold(value: string) {
  return value
    .toLocaleLowerCase('tr')
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/ı/g, 'i');
}

/** Sadeleştirilmiş metinde bulunan yeri özgün metne eşleyip kısa bir parça döndürür. */
function snippet(text: string, term: string) {
  let folded = '';
  const map: number[] = [];
  let i = 0;
  for (const char of text) {
    for (const f of fold(char)) {
      folded += f;
      map.push(i);
    }
    i += char.length;
  }

  const at = folded.indexOf(term);
  if (at < 0) return undefined;
  const start = Math.max(0, map[at] - 60);
  const end = Math.min(text.length, map[at] + 90);
  return `${start > 0 ? '…' : ''}${text.slice(start, end).trim()}${end < text.length ? '…' : ''}`;
}

export type Result = { yazi: Yazi; snippet?: string };

/** Tüm kelimeler geçmeli. Sıra: başlık, etiket/özet, gövde. */
export function search(yazilar: Yazi[], query: string): Result[] {
  const terms = fold(query).split(/\s+/).filter(Boolean);
  if (terms.length === 0) return yazilar.map((yazi) => ({ yazi }));

  return yazilar
    .flatMap((yazi) => {
      const title = fold(yazi.title);
      const meta = fold(`${yazi.tag} ${yazi.summary}`);
      const body = fold(yazi.text);

      let score = 0;
      for (const term of terms) {
        if (title.includes(term)) score += 100;
        else if (meta.includes(term)) score += 10;
        else if (body.includes(term)) score += 1;
        else return [];
      }

      const bodyTerm = terms.find((t) => !title.includes(t) && body.includes(t));
      return [{ yazi, score, snippet: bodyTerm && snippet(yazi.text, bodyTerm) }];
    })
    .sort((a, b) => b.score - a.score);
}
