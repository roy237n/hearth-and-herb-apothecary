import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { productSlug } from '@/lib/product-pages';
import { useCart, type Product } from '@/lib/store';
export function FAQ() {return <section className="scroll-reveal mx-auto max-w-5xl px-4 py-10"><h2 className="font-display text-2xl font-semibold">Product & ordering enquiries</h2><div className="mt-5 divide-y">{[
 ['Where can I review product specifications?','Open the product details for listed specifications, intended use and linked documents. Contact our team for any additional information you need.'],
 ['Are batch-specific COAs available?','Availability varies by product and batch. Request the relevant COA and match the product name, lot number, methods and results. A COA is not evidence of medical approval.'],
 ['How do I contact customer support?','Use WhatsApp, the enquiry form or customer chat. Include the product name, quantity and batch reference. Return to the same browser to view chat replies; clearing browser storage removes access.'],
 ['Do you support international enquiries?','Yes. We are based in China and the UK. Send your destination country to confirm product eligibility, available shipping options, charges and delivery estimates before proceeding.'],
 ['What should I confirm before ordering?','Confirm availability, specifications, supporting documents and destination requirements with our team. Follow product-specific storage instructions and any supplied safety data sheet.'],
 ['Do you provide medical or dosing advice?','No. Confirm intended use and legal eligibility for each product; this site does not provide medical or dosing advice.']
 ].map(([q,a])=><details className="py-4" key={q}><summary className="cursor-pointer font-semibold">{q}</summary><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{a}</p></details>)}</div></section>;}
export function ProductGrid({products,currency}:{products:Product[];currency:string}) {
  const cart=useCart();
 return <><div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-4">{products.map(p=><article className="group flex min-w-0 flex-col text-center" key={p.id}><Button asChild variant="ghost" className="relative h-auto w-full aspect-square overflow-hidden border bg-card p-0" aria-label={`View ${p.name}`}><Link to="/product/$slug" params={{slug:productSlug(p)}}>
 {p.image_url?<img src={p.image_url} alt={p.name} loading="lazy" className="h-full w-full object-contain transition-transform duration-300 motion-safe:group-hover:scale-105"/>:<span className="text-4xl text-muted-foreground">{p.name[0]}</span>}
 {p.tag && <span className="absolute left-2 top-2 bg-accent px-2 py-1 text-xs text-accent-foreground">{p.tag}</span>}</Link></Button><p className="mt-3 text-xs text-muted-foreground">{p.category}</p><h3 className="break-words font-display text-sm font-semibold">{p.name}</h3><p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{p.description}</p><p className="mt-2 font-semibold text-accent">{currency}{Number(p.price).toFixed(2)}</p><p className="text-xs text-muted-foreground">{p.stock>0?'Available for enquiry':'Currently unavailable'}</p><div className="mt-3 flex w-full flex-col gap-2 sm:mx-auto sm:w-auto sm:flex-row sm:justify-center"><Button asChild size="sm" variant="outline" className="w-full sm:w-auto"><Link to="/product/$slug" params={{slug:productSlug(p)}}>View details</Link></Button>{p.stock>0 && <Button size="sm" className="w-full sm:w-auto" onClick={()=>cart.add(p)}>Add to cart</Button>}</div></article>)}</div>
 {products.length===0 && <div className="py-12 text-center"><p className="text-muted-foreground">No products match this selection. Contact our team for product availability.</p><Button asChild variant="link"><Link to="/services-contact">Send a product enquiry</Link></Button></div>}
 </>;
}
