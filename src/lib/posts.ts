export type PostLike = {
  id?: string;
  file?: string;
  frontmatter?: Record<string, any>;
  data?: Record<string, any>;
};

export function postData(post: PostLike): Record<string, any> {
  return post.frontmatter ?? post.data ?? {};
}

export function getSlug(post: PostLike): string {
  const raw = post.id || post.file?.split(/[\\/]/).pop() || '';
  return raw.replace(/\.md$/, '');
}

export function toDate(post: PostLike): number {
  const d = new Date(postData(post).date);
  return Number.isNaN(d.valueOf()) ? 0 : d.valueOf();
}

export function isPublished(post: PostLike, now: number = Date.now()): boolean {
  return toDate(post) <= now;
}

export function sortNewestFirst(a: PostLike, b: PostLike): number {
  const diff = toDate(b) - toDate(a);
  if (diff !== 0) return diff;
  const aData = postData(a);
  const bData = postData(b);
  const aUpdated = new Date(aData.updatedDate ?? '').valueOf() || 0;
  const bUpdated = new Date(bData.updatedDate ?? '').valueOf() || 0;
  const updDiff = bUpdated - aUpdated;
  if (updDiff !== 0) return updDiff;
  if (aData.series && aData.series === bData.series) {
    const partDiff = (bData.seriesOrder ?? 0) - (aData.seriesOrder ?? 0);
    if (partDiff !== 0) return partDiff;
  }
  return getSlug(a).localeCompare(getSlug(b));
}

export function getPublishedPosts(posts: PostLike[], now: number = Date.now()): PostLike[] {
  return posts.filter((p) => isPublished(p, now)).sort(sortNewestFirst);
}

export function isSeriesPost(post: PostLike): boolean {
  return Boolean(postData(post).series);
}

export function getPublishedStandalonePosts(posts: PostLike[], now: number = Date.now()): PostLike[] {
  return posts.filter((p) => isPublished(p, now) && !isSeriesPost(p)).sort(sortNewestFirst);
}

export function getPublishedSeriesPosts(posts: PostLike[], now: number = Date.now()): PostLike[] {
  return posts.filter((p) => isPublished(p, now) && isSeriesPost(p)).sort(sortNewestFirst);
}

export function getRelatedPosts(
  posts: PostLike[],
  current: PostLike,
  category?: string,
  tags: string[] = [],
  limit = 3,
): PostLike[] {
  const currentSlug = getSlug(current);
  return posts
    .filter((p) => isPublished(p) && getSlug(p) !== currentSlug)
    .map((p) => {
      const data = postData(p);
      let score = 0;
      if (category && data.category === category) score += 2;
      const shared = (data.tags ?? []).filter((t: string) => tags.includes(t)).length;
      score += shared;
      return { post: p, score };
    })
    .sort((a, b) => b.score - a.score || sortNewestFirst(a.post, b.post))
    .slice(0, limit)
    .map(({ post }) => post);
}