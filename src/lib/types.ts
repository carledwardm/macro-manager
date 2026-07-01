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
    weight?: number;
    sessionNotes?: string;
}