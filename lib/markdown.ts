import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';
import rehypeSlug from 'rehype-slug';
import rehypeStringify from 'rehype-stringify';
import type { Root, Element } from 'hast';

/** Tek başına duran, başlığı olan görseli altyazılı <figure> yapar: ![alt](yol "Altyazı") */
function rehypeFigure() {
  return (tree: Root) => {
    tree.children = tree.children.map((node) => {
      if (node.type !== 'element' || node.tagName !== 'p' || node.children.length !== 1) {
        return node;
      }
      const img = node.children[0];
      if (img.type !== 'element' || img.tagName !== 'img' || !img.properties.title) return node;

      const caption = String(img.properties.title);
      delete img.properties.title;
      const figure: Element = {
        type: 'element',
        tagName: 'figure',
        properties: {},
        children: [
          img,
          {
            type: 'element',
            tagName: 'figcaption',
            properties: {},
            children: [{ type: 'text', value: caption }],
          },
        ],
      };
      return figure;
    });
  };
}

const html = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkRehype, { footnoteLabel: 'Dipnotlar', footnoteBackLabel: 'Metne dön' })
  .use(rehypeSlug)
  .use(rehypeFigure)
  .use(rehypeStringify);

export async function markdownToHtml(markdown: string) {
  return String(await html.process(markdown));
}

type Node = { type: string; value?: string; alt?: string | null; children?: Node[] };

const INLINE = new Set(['emphasis', 'strong', 'delete', 'link', 'linkReference']);

/** Arama için markdown işaretlerinden arındırılmış düz metin. */
export function markdownToText(markdown: string) {
  const walk = (node: Node): string => {
    if (node.type === 'html') return '';
    if (node.value !== undefined) return node.value;
    if (node.alt) return node.alt;
    const inner = (node.children ?? []).map(walk).join('');
    return INLINE.has(node.type) ? inner : `${inner} `;
  };
  const tree = unified().use(remarkParse).use(remarkGfm).parse(markdown);
  return walk(tree as Node).replace(/\s+/g, ' ').trim();
}
