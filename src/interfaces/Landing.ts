// Shapes for the landing page content in config/Landing/Landing.ts.

export interface FeatureInterface {
    title: string;
    description: string;
}

// Maps to a color role in SampleFormula.module.scss (.primary, .secondary...).
export type IngredientTone = 'primary' | 'secondary' | 'tertiary' | 'muted';

export interface IngredientInterface {
    name: string;
    grams: number;
    price: number; // dollars for this many grams
    tone: IngredientTone;
}

export interface SampleFormulaInterface {
    id: string;
    label: string;
    target: string;
    ingredients: IngredientInterface[];
    summary: string;
}
