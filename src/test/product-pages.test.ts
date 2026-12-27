import { describe, it, expect } from 'vitest';
import type { Product } from '@/lib/store';
import { productSlug, findPublicProduct, similarProducts, sitemapPaths, productHead } from '@/lib/product-pages';
const make=(id:string,name:string,category='Peptides',active=true,catalogue_visible=true)=>({id,name,category,active,catalogue_visible,description:'Product information',image_url:null}) as Product;
describe('dedicated product pages',()=>{
 it('gives same-name products distinct links',()=>{expect(productSlug(make('a','BPC-157'))).not.toBe(productSlug(make('b','BPC-157')));});
 it('keeps a shared link resolvable after a name changes',()=>{const old=productSlug(make('a','Old name'));expect(findPublicProduct([make('a','New name')],old)?.name).toBe('New name');});
 it('never exposes inactive or unapproved products',()=>{expect(findPublicProduct([make('a','Hidden','Peptides',true,false)],'hidden-a')).toBeUndefined();expect(findPublicProduct([make('a','Inactive','Peptides',false)],'inactive-a')).toBeUndefined();});
 it('suggests only other approved products from the same category',()=>{const p=make('a','A');expect(similarProducts([p,make('b','B'),make('c','C','Other'),make('d','D','Peptides',false)],p).map(x=>x.id)).toEqual(['b']);});
 it('includes each public product in sitemap but excludes private and checkout pages',()=>{const paths=sitemapPaths([make('a','A'),make('b','B','Peptides',true,false)]);expect(paths).toContain('/product/a-a');expect(paths).not.toContain('/product/b-b');expect(paths).not.toContain('/admin');expect(paths).not.toContain('/checkout');});
 it('uses individual canonical URLs and does not invent purchase offers',()=>{const head=productHead(make('a','A'));expect(head.links[0]?.href).toBe('https://www.glbiochempeptid.org/product/a-a');expect(JSON.parse(head.scripts[0]!.children)).not.toHaveProperty('offers');});
});
