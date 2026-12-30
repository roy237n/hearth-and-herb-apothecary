import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { productSlug } from '@/lib/product-pages';
import { useCart, type Product } from '@/lib/store';
export function FAQ() {
  const items = [
    {
      q: 'Where can I review product specifications?',
      a: `Open the product page from the Shop catalogue to review the full administrator-supplied description, stated strength or pack size, specifications, intended use and any linked supporting documents. Read the product name and strength carefully, because similarly named items or different pack sizes are not interchangeable. Where storage, handling or safety information is supplied, review it before making an enquiry. If a detail is missing or unclear, contact our team with the exact product name and the information you need; a product photograph alone should not be treated as proof of specification, quality or availability.`,
    },
    {
      q: 'Are batch-specific COAs available?',
      a: `Availability varies by product and batch, so request the relevant COA before proceeding and provide the product name, strength and lot or batch reference where available. When a document is supplied, check that it refers to the same product and batch you are considering, then review the laboratory details, report date, test methods and reported results. Identity, purity, content and sterility are different considerations; one result does not automatically establish the others. A COA is not evidence of medical approval or legal eligibility. If no document is linked on the product page, ask our team what supporting records are available rather than assuming a report exists.`,
    },
    {
      q: 'How do I contact customer support?',
      a: `You can use WhatsApp, the enquiry form on Services & Contact, or the live chat. For a product question, include the exact product name, stated strength or pack size, required quantity and any batch reference so the team can identify the correct item. For an order question, include your order reference and the email used when ordering, but do not send passwords, full payment-card details or sensitive medical information. The enquiry form is the best option when you want the request stored for the team to review in the administrative inbox. If live chat is unavailable, use WhatsApp or email and the team can continue the conversation through those channels.`,
    },
    {
      q: 'Do you support international enquiries?',
      a: `Yes. Our team handles enquiries from China, the UK and other destinations, but an enquiry is not a guarantee that every product can be supplied to every country. Send your destination country, the product name, strength, quantity and any batch or documentation request before ordering. The team can then review product availability, destination-specific requirements, available delivery options, charges and estimated timing where that information is available. Import rules, customs requirements and product eligibility can differ by destination, so confirm those details for your own circumstances before placing an order or arranging payment.`,
    },
    {
      q: 'What should I confirm before ordering?',
      a: `Confirm the exact product name, strength, pack size, price, currency and current availability, and make sure the item matches your intended requirements. Review the stated intended use, specifications, storage instructions, safety information and any available batch documentation. For international orders, also confirm destination eligibility, delivery options, charges and any applicable import requirements before payment. Check that your contact details and delivery information are accurate, and keep your order reference for follow-up. If anything on the product page is unclear, ask before ordering; do not assume that a similar product, a different strength or an old photograph represents the same item.`,
    },
    {
      q: 'Do you provide medical or dosing advice?',
      a: `No. The website provides product information and enquiry support, but it does not diagnose conditions, recommend treatment, prescribe products or provide dosing instructions. Confirm the intended use and legal eligibility of each product for your destination, and consult a qualified healthcare professional about medical questions, possible interactions, side effects or whether a product is appropriate for you. Product descriptions, packaging photographs and supporting documents should not be interpreted as medical approval or a substitute for professional advice. If you have an urgent medical concern or a serious reaction, contact an appropriate local medical service rather than waiting for a website reply.`,
    },
  ];

  return (
    <section className="scroll-reveal mx-auto max-w-5xl px-4 py-10">
      <h2 className="font-display text-2xl font-semibold">Product & ordering enquiries</h2>
      <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">Detailed answers about product information, supporting documents, enquiries and ordering.</p>
      <div className="mt-5 divide-y">
        {items.map(({ q, a }) => (
          <details className="py-5" key={q}>
            <summary className="cursor-pointer font-semibold leading-relaxed">{q}</summary>
            <p className="mt-3 max-w-4xl text-sm leading-7 text-muted-foreground">{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
export function ProductGrid({products,currency}:{products:Product[];currency:string}) {
  const cart=useCart();
 return <><div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-4">{products.map(p=><article className="group flex min-w-0 flex-col text-center" key={p.id}><Button asChild variant="ghost" className="relative h-auto w-full aspect-square overflow-hidden border bg-card p-0" aria-label={`View ${p.name}`}><Link to="/product/$slug" params={{slug:productSlug(p)}}>
 {p.image_url?<img src={p.image_url} alt={p.name} loading="lazy" className="h-full w-full object-contain transition-transform duration-300 motion-safe:group-hover:scale-105"/>:<span className="text-4xl text-muted-foreground">{p.name[0]}</span>}
 {p.tag && <span className="absolute left-2 top-2 bg-accent px-2 py-1 text-xs text-accent-foreground">{p.tag}</span>}</Link></Button><p className="mt-3 text-xs text-muted-foreground">{p.category}</p><h3 className="break-words font-display text-sm font-semibold">{p.name}</h3><p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{p.description}</p><p className="mt-2 font-semibold text-accent">{currency}{Number(p.price).toFixed(2)}</p><p className="text-xs text-muted-foreground">{p.stock>0?'Available for enquiry':'Currently unavailable'}</p><div className="mt-3 flex w-full flex-col gap-2 sm:mx-auto sm:w-auto sm:flex-row sm:justify-center"><Button asChild size="sm" variant="outline" className="w-full sm:w-auto"><Link to="/product/$slug" params={{slug:productSlug(p)}}>View details</Link></Button>{p.stock>0 && <Button size="sm" className="w-full sm:w-auto" onClick={()=>cart.add(p)}>Add to cart</Button>}</div></article>)}</div>
 {products.length===0 && <div className="py-12 text-center"><p className="text-muted-foreground">No products match this selection. Contact our team for product availability.</p><Button asChild variant="link"><Link to="/services-contact">Send a product enquiry</Link></Button></div>}
 </>;
}
