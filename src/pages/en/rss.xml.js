import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { getPublishedPosts, getSlug } from '../../lib/posts';

export async function GET(context) {
  const posts = getPublishedPosts(await getCollection('blog-en'));
  return rss({
    title: 'ByteNesia - Alif Afriza',
    description: 'Independent, critical technology information that takes the side of users. Tutorials, tips, and insights for getting the most out of your own gear.',
    site: context.site,
    items: posts
      .map((post) => {
        return {
          title: post.data.title,
          pubDate: post.data.date,
          description: post.data.description,
          link: `/en/blog/${getSlug(post)}/`,
        };
      }),
    customData: '<language>en-us</language>',
  });
}
