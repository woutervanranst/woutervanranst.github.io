import fs from 'node:fs';
import path from 'node:path';
import { imageSize } from 'image-size';

/** Wide tables scroll in their own box, and images reserve their space before they load. */
export default function rehypeArticle() {
  const walk = (node) => {
    node.children?.forEach((child, i) => {
      if (child.tagName === 'table') {
        node.children[i] = {
          type: 'element',
          tagName: 'div',
          properties: { className: ['table'], role: 'group', ariaLabel: 'Table', tabIndex: 0 },
          children: [child],
        };
      }
      if (child.tagName === 'img') {
        const src = decodeURI(child.properties.src ?? '');
        if (src.startsWith('/')) {
          // Fails the build when an image is missing, on purpose
          const { width, height } = imageSize(fs.readFileSync(path.join('public', src)));
          Object.assign(child.properties, { width, height });
        }
        Object.assign(child.properties, { loading: 'lazy', decoding: 'async' });
      }
      walk(child);
    });
  };
  return walk;
}
