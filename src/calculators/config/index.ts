/*export const calculators: Record<string, CalculatorConfig> = {};*/

export interface CalculatorConfig<TDefaults = unknown> {
  slug: string;
  meta: {
    title: string;
    description?: string;
  };
  defaults: TDefaults;
  features?: {
    graph?: boolean;
    table?: boolean;
    explanation?: boolean;
  };
}