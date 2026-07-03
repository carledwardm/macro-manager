// Intended for data submission
export type macroData = {
    authorId: string;
    trainingDayType: string;
    date: string;
    calories: number;
    calorieLimit: number;
    protein: number;
    proteinLimit: number;
    carbs: number;
    carbsLimit: number;
    fat: number;
    fatLimit: number;
    weight?: number | undefined;
    sessionNotes?: string;
}

// Extends macroData with a document ID for rendering
export type entryData = macroData & {
    docId: string;
    meals?: mealData[];
}

export type mealData = {
    mealId?: string;
    authorId: string;
    entryId: string;
    mealTitle: string;
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
}