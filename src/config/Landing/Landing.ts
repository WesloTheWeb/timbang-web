import { FeatureInterface, SampleFormulaInterface } from "@/interfaces";

// All landing page copy lives here so content edits never touch components.

export const howItWorksSteps: FeatureInterface[] = [
    {
        title: 'Set your targets',
        description: 'Choose a protein minimum, a calorie limit and a serving size. Leave out any food you won’t eat.'
    },
    {
        title: 'Price your pantry',
        description: 'Search USDA foods and enter what you pay. The nutrition facts are already there.'
    },
    {
        title: 'Get the grams',
        description: 'Timbang solves for the cheapest mix that meets every target. If nothing can, it tells you which target is in the way.'
    }
];

export const useCases: FeatureInterface[] = [
    {
        title: 'Make a recipe cheaper',
        description: 'Start with a snack bar you already make and look for a lower-cost version with the same protein.'
    },
    {
        title: 'Meal prep on a budget',
        description: 'Ask for 40 g of protein under 600 calories and see what it costs per meal.'
    },
    {
        title: 'Know your real cost',
        description: 'Change one ingredient’s price and every formula that uses it updates.'
    }
];

// Sample prices only. The card total is summed from these, not stored.
export const sampleFormulas: SampleFormulaInterface[] = [
    {
        id: 'snack-bar',
        label: 'Snack bar',
        target: 'At least 20 g protein, under 250 calories',
        ingredients: [
            { name: 'Rolled oats', grams: 30, price: 0.09, tone: 'primary' },
            { name: 'Whey protein', grams: 17, price: 0.51, tone: 'secondary' },
            { name: 'Pumpkin seeds', grams: 10, price: 0.12, tone: 'tertiary' },
            { name: 'Honey', grams: 3, price: 0.03, tone: 'muted' }
        ],
        summary: '21 g protein, 240 calories'
    },
    {
        id: 'dinner',
        label: 'Dinner',
        target: 'At least 40 g protein, under 600 calories',
        ingredients: [
            { name: 'Chicken breast', grams: 150, price: 1.2, tone: 'primary' },
            { name: 'White rice (dry)', grams: 60, price: 0.1, tone: 'secondary' },
            { name: 'Broccoli', grams: 100, price: 0.3, tone: 'tertiary' },
            { name: 'Olive oil', grams: 8, price: 0.08, tone: 'muted' }
        ],
        summary: '53 g protein, 570 calories'
    }
];
