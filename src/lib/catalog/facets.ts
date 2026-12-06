export type CatalogFacet = {
  key: string;
  label: string;
  kind: string;
  unit?: string;
  multiple: boolean;
  options: { id: string; label: string; count: number }[];
  min?: string;
  max?: string;
};

export function applyFacetQuery(query: URLSearchParams, selections: Record<string, string[]>) {
  const keys = { axis: 'variantOptions', spec: 'specOptions', boolean: 'booleans', number: 'numbers' } as const;
  if (selections.brand?.length) query.set('brandIds', selections.brand.join(','));
  for (const [prefix, parameter] of Object.entries(keys)) {
    const dimensions = Object.entries(selections).flatMap(([key, values]) =>
      key.startsWith(prefix + ':') && values.length ? [key.slice(prefix.length + 1) + ':' + values.join(',')] : []);
    if (dimensions.length) query.set(parameter, dimensions.join(';'));
  }
}
