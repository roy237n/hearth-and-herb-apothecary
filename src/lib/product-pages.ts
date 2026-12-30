import type { Product, Settings } from './store';
import { canonicalOrigin } from './storefront';
import { safeHttps } from './messaging-schema';
import { productPhotos } from './product-photos';
export const PUBLIC_ORIGIN = 'https://www.glbiochempeptid.org';
export function productSlug(product: Pick<Product, 'id' | 'name'>) {
  const name = product.name.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'product';
  return `${name}-${product.id}`;
}
export function findPublicProduct(products: Product[], slug: string) {
  return products.find(p => p.active && p.catalogue_visible && (productSlug(p) === slug || slug.endsWith(`-${p.id}`)));
}
export function similarProducts(products: Product[], product: Product) {
  return products.filter(p => p.id !== product.id && p.active && p.catalogue_visible && p.category === product.category).slice(0, 4);
}
export function publicOrigin(settings?: Settings | null) { return canonicalOrigin(settings?.canonical_origin) || PUBLIC_ORIGIN; }
export function contentHead(title: string, description: string, path: string, settings?: Settings | null, image?: string | null) {
  const url = publicOrigin(settings) + path;
  const photo = safeHttps(image || "");
  return { meta: [{ title }, { name: 'description', content: description }, { property: 'og:title', content: title }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { property: 'og:url', content: url }, { name: 'twitter:card', content: photo ? 'summary_large_image' : 'summary' }, ...(photo ? [{property:'og:image',content:photo},{name:'twitter:image',content:photo}] : [])], links: [{ rel: 'canonical', href: url }] };
}
export function productHead(product: Product, settings?: Settings | null) {
  const path = `/product/${productSlug(product)}`;
  const photos = productPhotos(product).map(safeHttps).filter((url): url is string => !!url);
  const description = `${product.name} from GL Biochem Peptide. ${product.description?.replace(/\s+/g, ' ').trim() || 'Review product specifications and enquire about availability and supporting documentation.'}`.slice(0, 160);
  return { ...contentHead(`${product.name} | GL Biochem Peptide`, description, path, settings, photos[0]), scripts: [{ type: 'application/ld+json', children: JSON.stringify({'@context':'https://schema.org','@type':'Product',name:product.name,description,category:product.category,url:publicOrigin(settings)+path,...(photos.length?{image:photos}:{}),brand:{'@type':'Brand',name:'GL Biochem Peptide'}}).replace(/</g,'\\u003c') }] };
}
export function sitemapPaths(products: Product[]) {
  return ['', '/shop', '/services-contact', '/terms', '/privacy', '/shipping-returns', '/disclaimer', ...products.filter(p=>p.active && p.catalogue_visible).map(p=>`/product/${productSlug(p)}`)];
}
