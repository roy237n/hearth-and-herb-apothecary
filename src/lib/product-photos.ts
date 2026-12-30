import { safeHttps } from './messaging-schema';

type PhotoFields = { image_url: string | null; image_urls?: string[] };

export function productPhotos(product: PhotoFields): string[] {
  return [...new Set([product.image_url, ...(product.image_urls ?? [])]
    .map(url => url?.startsWith('/') && !url.startsWith('//') && !url.includes('\\') ? url : safeHttps(url ?? ''))
    .filter((url): url is string => !!url))];
}

export function mainProductPhoto(product: PhotoFields, url: string) {
  const photos = productPhotos(product);
  if (!photos.includes(url)) return { image_url: product.image_url, image_urls: product.image_urls ?? [] };
  return { image_url: url, image_urls: photos.filter(photo => photo !== url) };
}