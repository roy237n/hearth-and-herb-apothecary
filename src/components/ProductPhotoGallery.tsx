import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { productPhotos } from '@/lib/product-photos';
import type { Product } from '@/lib/store';

export function ProductPhotoGallery({ product }: { product: Product }) {
  const photos = productPhotos(product);
  const [selected, setSelected] = useState<string | null>(null);
  const current = selected && photos.includes(selected) ? selected : photos[0];
  return <section className="order-2 min-w-0 lg:order-1" aria-label="Product photographs">
    <div className="flex aspect-square max-h-[460px] items-center justify-center rounded-lg border bg-card p-5">
      {current ? <img src={current} alt={product.name} width={1024} height={1024} fetchPriority="high" className="h-full w-full object-contain" /> : <p className="text-muted-foreground">Product photo not available</p>}
    </div>
    {photos.length > 1 && <>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Choose a product photo">
        {photos.map((url, index) => <Button type="button" key={url} variant="outline" aria-label={`View photo ${index + 1}`} aria-pressed={url === current} onClick={() => setSelected(url)} className={`h-16 w-16 overflow-hidden rounded-md p-1 ${url === current ? 'border-accent ring-2 ring-accent' : ''}`}>
          <img src={url} alt="" width={64} height={64} loading="lazy" className="h-full w-full object-contain" />
        </Button>)}
      </div>
      <p className="mt-2 text-xs text-muted-foreground" aria-live="polite">Photo {photos.indexOf(current ?? '') + 1} of {photos.length}</p>
    </>}
  </section>;
}