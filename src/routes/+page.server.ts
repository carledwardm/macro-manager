import type { Actions } from './$types';
import type { macroData } from '../lib/types';
import { collection, addDoc} from 'firebase/firestore';
import { db } from '../firebase';
import { entries } from '../firebase';

export const actions = {
    submit: async (event) => {
        const form = await event.request.formData();
        const pounds = form.get('weight');
        const userNotes = form.get('sessionNotes');
        const data: macroData = {
            authorId: String(form.get('authorId')),
            trainingDayType: String(form.get('trainingDayType')),
            date: String(form.get('date')),
            calories: Number(form.get('calories')),
            calorieLimit: Number(form.get('calorieLimit')),
            protein: Number(form.get('protein')),
            proteinLimit: Number(form.get('proteinLimit')),
            carbs: Number(form.get('carbs')),
            carbsLimit: Number(form.get('carbsLimit')),
            fat: Number(form.get('fat')),
            fatLimit: Number(form.get('fatLimit')),
            weight: pounds ? Number(pounds) : undefined,
            sessionNotes: userNotes ? String(userNotes) : undefined,
        };

        try {
            const docRef = await addDoc(collection(db, "macroEntries"), data);
            return { 
                type: 'success', 
                entry: { docId: docRef.id,
                    ...data
                 } };

        } catch (error) {
            console.error("Error adding document: ", error);
        } return;
    }, 
    // edit: async (event) => {
    //     const form = await event.request.formData();
    //     const pounds = form.get('weight');
    //     const userNotes = form.get('sessionNotes');
    //     const id = form.get('id');
    //     const index = entries.findIndex(entry => entry.id === id);

    //     const updatedData: macroData = {
    //         id: String(id),
    //         trainingDayType: String(form.get('trainingDayType')),
    //         date: String(form.get('date')),
    //         calories: Number(form.get('calories')),
    //         calorieLimit: Number(form.get('calorieLimit')),
    //         protein: Number(form.get('protein')),
    //         proteinLimit: Number(form.get('proteinLimit')),
    //         carbs: Number(form.get('carbs')),
    //         carbsLimit: Number(form.get('carbsLimit')),
    //         fat: Number(form.get('fat')),
    //         fatLimit: Number(form.get('fatLimit')),
    //         weight: pounds ? Number(pounds) : undefined,
    //         sessionNotes: userNotes ? String(userNotes) : undefined
    //     };
    //     entries[index] = updatedData;
    // }
} satisfies Actions;
