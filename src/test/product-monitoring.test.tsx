import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { ensureCartProduct, type Product } from '@/lib/store';
import { mainProductPhoto, productPhotos } from '@/lib/product-photos';
import { productHead } from '@/lib/product-pages';
import { ProductPhotoGallery } from '@/components/ProductPhotoGallery';

const product = { id: 'photo-product', name: 'Photo product', stock: 2, price: 10, image_url: 'https://example.com/front.jpg', image_urls: ['https://example.com/back.jpg', 'https://example.com/pack.jpg'] } as Product;

describe('product ordering', () => {
  it('adds one unit when ordering an item not yet in the cart', () => {
    expect(ensureCartProduct([], product)).toEqual([{ id: product.id, name: product.name, price: 10, qty: 1 }]);
  });
  it('preserves the chosen quantity on repeated order clicks', () => {
    const items = [{ id: product.id, name: product.name, price: 10, qty: 3 }];
    expect(ensureCartProduct(ensureCartProduct(items, product), product)).toEqual(items);
  });
  it('does not add an unavailable product', () => {
    expect(ensureCartProduct([], { ...product, stock: 0 })).toEqual([]);
  });
});

describe('multiple product pictures', () => {
  it('keeps the main photo first and includes all distinct safe extra photos', () => {
    expect(productPhotos({ ...product, image_urls: [...product.image_urls, product.image_url!, 'javascript:alert(1)'] })).toEqual([product.image_url, ...product.image_urls]);
  });
  it('changes the main photo without losing the original', () => {
    expect(productPhotos(mainProductPhoto(product, product.image_urls[1]!))).toEqual([product.image_urls[1], product.image_url, product.image_urls[0]]);
  });
  it('preserves single-photo products and uses an extra when there is no main', () => {
    expect(productPhotos({ image_url: product.image_url })).toEqual([product.image_url]);
    expect(productPhotos({ ...product, image_url: null })).toEqual(product.image_urls);
  });
  it('preserves existing hosted app-relative photos without accepting external protocol-relative links', () => {
    expect(productPhotos({ image_url: '/__l5e/assets-v1/front.jpg', image_urls: ['//other.example/photo.jpg'] })).toEqual(['/__l5e/assets-v1/front.jpg']);
  });
  it('lets customers select every photo in the gallery', () => {
    render(<ProductPhotoGallery product={product} />);
    fireEvent.click(screen.getByRole('button', { name: 'View photo 3' }));
    expect(screen.getByRole('img', { name: product.name })).toHaveAttribute('src', product.image_urls[1]);
    expect(screen.getByRole('button', { name: 'View photo 3' })).toHaveAttribute('aria-pressed', 'true');
    cleanup();
  });
  it('includes all gallery photos in product structured data', () => {
    const head = productHead(product);
    expect(JSON.parse(head.scripts[0]!.children).image).toEqual(productPhotos(product));
  });
});