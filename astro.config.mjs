import { defineConfig, fontProviders } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import rehypeArticle from './plugins/rehype-article.mjs';

export default defineConfig({
  site: 'https://wouteronarchitecture.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  compressHTML: true,
  devToolbar: { enabled: false },
  markdown: {
    processor: unified({
      // "--" is an en dash and "---" an em dash, as it was in Jekyll
      smartypants: { dashes: 'oldschool' },
      rehypePlugins: [rehypeArticle],
    }),
    syntaxHighlight: { type: 'shiki', excludeLangs: ['mermaid', 'math'] },
    shikiConfig: { theme: 'css-variables' },
  },
  fonts: [
    { name: 'Schibsted Grotesk', cssVariable: '--font-sans', provider: fontProviders.google(), weights: ['400 700'], styles: ['normal', 'italic'], subsets: ['latin', 'latin-ext'] },
    { name: 'Fragment Mono', cssVariable: '--font-mono', provider: fontProviders.google(), weights: [400], styles: ['normal'], subsets: ['latin'], fallbacks: ['monospace'] },
  ],
});
