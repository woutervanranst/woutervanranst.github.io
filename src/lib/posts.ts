import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

/** All published posts, newest first. A post with a date in the future waits for the next build after that date. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('posts', ({ data }) => import.meta.env.DEV || data.date <= new Date());
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime() || (a.id < b.id ? 1 : -1));
}

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
/** Titles may strike words through with <s>; anything else, like Result<T>, is text. */
export const titleHtml = (title: string) => escape(title).replace(/&lt;(\/?s)&gt;/g, '<$1>');
export const titleText = (title: string) => title.replace(/<\/?s>/g, '');

export function minutes(post: Post): number {
  const words = (post.rendered?.html ?? '').split(/\s+/).filter(Boolean).length;
  return words < 270 ? 1 : Math.floor(words / 135);
}

const format = (options: Intl.DateTimeFormatOptions) => {
  const f = new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', ...options });
  return (date: Date) => f.format(date);
};
export const longDate = format({ day: 'numeric', month: 'long', year: 'numeric' });
export const shortDate = format({ day: 'numeric', month: 'short' });
