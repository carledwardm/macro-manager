import type { macroData } from './types';

export const mockEntries: macroData[] = [
    {
        trainingDayType: 'Upper Body',
        date: '2026-06-29',
        calories: 2550,
        protein: 190,
        carbs: 240,
        fat: 70,
        weight: 186,
        sessionNotes: 'Heavy bench, incline DB, rows. Felt strong.'
    },
    {
        trainingDayType: 'Lower Body',
        date: '2026-06-28',
        calories: 2725,
        protein: 200,
        carbs: 285,
        fat: 65,
        weight: 186,
        sessionNotes: 'Squats and RDLs. Legs destroyed.'
    },
    {
        trainingDayType: 'Rest Day',
        date: '2026-06-27',
        calories: 2200,
        protein: 180,
        carbs: 170,
        fat: 75
    },
    {
        trainingDayType: 'Cardio',
        date: '2026-06-26',
        calories: 2350,
        protein: 185,
        carbs: 210,
        fat: 60,
        sessionNotes: '35 min incline treadmill.'
    },
    {
        trainingDayType: 'Push',
        date: '2026-06-25',
        calories: 2600,
        protein: 195,
        carbs: 250,
        fat: 72
    },
    {
        trainingDayType: 'Pull',
        date: '2026-06-24',
        calories: 2585,
        protein: 198,
        carbs: 245,
        fat: 69,
        sessionNotes: 'Added weighted pull-ups.'
    },
    {
        trainingDayType: 'Leg Day',
        date: '2026-06-23',
        calories: 2750,
        protein: 205,
        carbs: 300,
        fat: 68,
        weight: 187
    },
    {
        trainingDayType: 'Conditioning',
        date: '2026-06-22',
        calories: 2300,
        protein: 180,
        carbs: 190,
        fat: 62,
        sessionNotes: 'Intervals on assault bike.'
    }
];