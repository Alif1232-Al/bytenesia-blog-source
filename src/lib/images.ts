const UNSPLASH_WIDTHS = [320, 480, 640, 800, 1200];

export function isUnsplash(src: string): boolean {
  return src.includes('images.unsplash.com');
}

export function unsplashSrcset(src: string, widths: number[] = UNSPLASH_WIDTHS): string | undefined {
  if (!src || !isUnsplash(src)) return undefined;
  try {
    const url = new URL(src);
    return widths
      .map((w) => `${url.href.replace(/([?&])w=\d+/, `$1w=${w}`)} ${w}w`)
      .join(', ');
  } catch {
    return undefined;
  }
}
