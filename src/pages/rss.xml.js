import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { getPublishedPosts, getSlug } from '../lib/posts';

export async function GET(context) {
  const posts = getPublishedPosts(await getCollection('blog'));
  return rss({
    title: 'ByteNesia - Alif Afriza',
    description: 'Tips, tutorial, dan wawasan teknologi untuk membantu kamu memahami dan memanfaatkan teknologi dalam kehidupan sehari-hari.',
    site: context.site,
    items: posts
      .map((post) => {
        return {
          title: post.data.title,
          pubDate: post.data.date,
          description: post.data.description,
          link: `/blog/${getSlug(post)}/`,
        };
      }),
    customData: '<language>id-id</language>',
  });
}
