import { listCollections } from '@/lib/catalog/collections';
import { CheckoutForm } from './CheckoutForm';

export default async function CheckoutPage() {
  const preview = process.env.GITHUB_PAGES === '1';
  const recommendations = preview ? [] : await listCollections('Checkout').catch(() => []);
  return <CheckoutForm recommendations={recommendations} preview={preview} />;
}
