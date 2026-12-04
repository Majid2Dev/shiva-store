import type { Product } from '@/lib/catalog/preview';

type Option = {
  attributeId: string | number;
  attributeLabel: string;
  attributeCode: string;
  optionId: string | number;
  optionLabel: string;
  hex?: string;
};
export type DetailVariant = { id: string; product: Product; options: Option[] };
export type VariantSelection = Record<string, string>;

export function matches(variant: DetailVariant, selection: VariantSelection) {
  return Object.entries(selection).every(([axis, choice]) =>
    variant.options.some(option => String(option.attributeId) === axis && String(option.optionId) === choice));
}

export function variantAxes(variants: DetailVariant[]) {
  const axes = new Map<string, { id: string; label: string; color: boolean; options: Map<string, Option> }>();
  for (const { options } of variants) {
    for (const option of options) {
      const id = String(option.attributeId);
      const axis = axes.get(id) ?? {
        id,
        label: option.attributeLabel,
        color: /color|colour|رنگ/i.test(option.attributeCode + ' ' + option.attributeLabel),
        options: new Map<string, Option>(),
      };
      axis.options.set(String(option.optionId), option);
      axes.set(id, axis);
    }
  }
  return [...axes.values()].sort((a, b) => Number(b.color) - Number(a.color));
}

