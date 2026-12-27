import { createFileRoute, Link, notFound, redirect, useRouter } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { ArrowLeft, Check, ShoppingBag } from 'lucide-react';
import { SiteHeader, SiteFooter } from '@/components/SiteHeader';
import { ProductGrid } from '@/components/StoreExtras';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { storefrontQuery } from '@/lib/storefront';
import { findPublicProduct, productSlug, productHead, similarProducts } from '@/lib/product-pages';
import { safeHttps } from '@/lib/messaging-schema';
import { useCart } from '@/lib/store';

export const Route = createFileRoute('/product/$slug')({
  validateSearch: (s: Record<string, unknown>): { tab?: string } => typeof s['tab'] === 'string' ? { tab: s['tab'] } : {},
  loader: async ({context, params}) => {
    const data = await context.queryClient.ensureQueryData(storefrontQuery);
    const product = findPublicProduct(data.products, params.slug);
    if (!product) throw notFound();
    if (params.slug !== productSlug(product)) throw redirect({to:'/product/$slug',params:{slug:productSlug(product)},statusCode:301});
    return { product, settings: data.settings };
  },
  head: ({loaderData}) => loaderData ? productHead(loaderData.product, loaderData.settings) : {meta:[{title:'Product unavailable | GL Biochem Peptide'},{name:'robots',content:'noindex'}]},
  component: ProductPage,
  notFoundComponent: () => <div className="mx-auto max-w-xl px-4 py-20 text-center"><h1 className="font-display text-3xl font-semibold">Product not found</h1><p className="my-5 text-muted-foreground">This product is not currently listed in our public catalogue.</p><Button asChild><Link to="/shop">Back to shop</Link></Button></div>,
  errorComponent: ({reset}) => { const router=useRouter(); return <div className="p-12 text-center"><h1 className="text-2xl font-semibold">Product information could not be loaded</h1><Button className="mt-5" onClick={()=>{router.invalidate();reset();}}>Try again</Button></div>; },
});
function ProductPage() {
  const {data} = useSuspenseQuery(storefrontQuery);
  const {slug}=Route.useParams();
  const product=findPublicProduct(data.products,slug);
  const search=Route.useSearch();
  const navigate=Route.useNavigate();
  const cart=useCart();
  const [added,setAdded]=useState(false);
  if(!product) throw notFound();
  const currency=data.settings?.currency || '$';
  const documentation=safeHttps(product.documentation_url);
  const tabs=[{id:'description',label:'Description',text:product.description},{id:'intended-use',label:'Intended use',text:product.intended_use},{id:'specifications',label:'Specifications',text:product.specifications}].filter(t=>!!t.text);
  if(documentation) tabs.push({id:'documentation',label:'Documentation',text:documentation});
  const active=tabs.some(t=>t.id===search.tab)?search.tab:tabs[0]?.id;
  const related=similarProducts(data.products,product);
  const phone=(data.settings?.phone || '').replace(/\D/g,'');
  const whatsapp=`https://wa.me/${phone}?text=${encodeURIComponent(`Product order enquiry — GL Biochem Peptide\n${product.name}\nListed price: ${currency}${Number(product.price).toFixed(2)}\nPlease confirm availability, destination eligibility and payment details.`)}`;
  function add(){if(!product)return;cart.add(product);setAdded(true);}
  return <div className="min-h-screen bg-background text-foreground"><SiteHeader/><main className="mx-auto max-w-7xl px-4 py-5 md:py-8">
    <Link to="/shop" className="mb-5 inline-flex items-center gap-2 text-sm text-muted-foreground"><ArrowLeft className="h-4 w-4"/>Back to shop</Link>
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-10">
      <section className="order-2 lg:order-1" aria-label="Product photograph"><div className="flex aspect-square max-h-[460px] items-center justify-center rounded-lg border bg-card p-5">{product.image_url?<img src={product.image_url} alt={product.name} width={1024} height={1024} fetchPriority="high" className="h-full w-full object-contain"/>:<p className="text-muted-foreground">Product photo not available</p>}</div></section>
      <section className="order-1 min-w-0 lg:order-2"><Link to="/shop" search={{cat:product.category}} className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{product.category}</Link><h1 className="mt-2 break-words font-display text-3xl font-semibold md:text-4xl">{product.name}</h1>
        <div className="mt-4 flex flex-wrap items-center gap-4"><p className="text-2xl font-semibold text-accent">{currency}{Number(product.price).toFixed(2)}</p><span className="rounded-full bg-muted px-3 py-1 text-xs">{product.stock>0?'Available for enquiry':'Currently unavailable'}</span></div>
        <div className="mt-5 grid gap-2 sm:grid-cols-2"><Button size="lg" disabled={product.stock<=0} onClick={add}>{added?<Check className="h-4 w-4"/>:<ShoppingBag className="h-4 w-4"/>}{added?'Add another to cart':'Add to cart'}</Button><Button size="lg" asChild variant="outline"><Link to="/checkout" onClick={()=>{if(product.stock>0)cart.add(product);}}>Place an order</Link></Button>{phone && <Button asChild variant="outline"><a href={whatsapp} target="_blank" rel="noopener noreferrer">Order on WhatsApp</a></Button>}<Button asChild variant="outline"><Link to="/services-contact" search={{product:product.name}}>Enquire about this product</Link></Button></div>
        {added && <p role="status" className="mt-2 text-sm">Added to cart. <Link to="/checkout" className="underline">Review your order</Link></p>}
        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">Orders are enquiries. Our team confirms availability, destination eligibility and payment details before payment.</p>
        {tabs.length>0 && <Tabs value={active || "description"} onValueChange={tab=>{navigate({search:{tab},replace:true,resetScroll:false});}} className="mt-6 border-t pt-4"><TabsList className="h-auto w-full flex-wrap justify-start gap-1 bg-muted p-1">{tabs.map(t=><TabsTrigger key={t.id} value={t.id} className="whitespace-normal text-xs sm:text-sm">{t.label}</TabsTrigger>)}</TabsList>{tabs.map(t=><TabsContent key={t.id} value={t.id} forceMount className="mt-4 data-[state=inactive]:hidden"><h2 className="mb-2 font-display text-lg font-semibold">{t.label}</h2>{t.id==='documentation'?<a href={documentation} target="_blank" rel="noreferrer" className="text-sm underline">View supporting documentation</a>:<p className="whitespace-pre-wrap break-words text-sm leading-relaxed text-muted-foreground">{t.text}</p>}</TabsContent>)}</Tabs>}
      </section>
    </div>
    {related.length>0 && <section className="mt-12 border-t pt-8"><h2 className="font-display text-2xl font-semibold">Similar products</h2><p className="mt-2 text-sm text-muted-foreground">More products in {product.category}.</p><ProductGrid products={related} currency={currency}/></section>}
  </main><SiteFooter/></div>;
}
