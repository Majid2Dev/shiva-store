type OrderItem = {
  productId: string | number;
  variantId?: string | number | null;
  productName?: string | null;
  productSlug?: string | null;
  productImage?: string | null;
  sku?: string | null;
  options?: { attributeId: string | number; attributeLabel: string; optionLabel: string }[] | null;
  numberOfRequest: number;
  staticPrice: string;
  payableUnitPrice?: string | null;
  lineAmount?: string | null;
  appliedDiscountPercentage?: number | null;
};

export type OrderSummary = {
  items?: OrderItem[];
  orderId: string; orderNumber: string; orderReference?: string; status: string; paymentStatus: string;
  currency?: string; totalAmount: string; createdAt?: string;
};

export function isOrder(value: unknown): value is OrderSummary {
  if (!value || typeof value !== 'object') return false;
  const row = value as Partial<OrderSummary>;
  return typeof row.orderId === 'string' && /^[1-9][0-9]*$/.test(row.orderId) &&
    typeof row.orderNumber === 'string' && typeof row.status === 'string' &&
    typeof row.paymentStatus === 'string' && typeof row.totalAmount === 'string';
}

export function orderReference(order: OrderSummary) {
  return order.orderReference ?? 'LOS/' + order.orderId.padStart(7, '0');
}

export function customerOrderHref(order: OrderSummary) {
  return '/dashboard/orders/?' + new URLSearchParams({ reference: orderReference(order) });
}
