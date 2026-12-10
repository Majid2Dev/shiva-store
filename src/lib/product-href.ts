export function productHref(product: { id: string | number; slug: string; live?: unknown }, variantId?: string) {
  const slug = encodeURIComponent(product.slug);
  const path = product.live && process.env.NEXT_PUBLIC_STATIC_PREVIEW !== '1' ? '/product/' + product.id + '/' + slug + '/' : '/product/' + slug + '/';
  return variantId && /^[1-9][0-9]*$/.test(variantId) ? path + '?' + new URLSearchParams({ variantId }) : path;
}
