import type { Actions } from './$types';
import type { macroData } from '../lib/types';
import { mockEntries } from '../lib/mockData';
import { collection, addDoc } from 'firebase/firestore';
import { db, auth } from '../firebase';

let entries: macroData[] = [...mockEntries].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

// export const actions = {
//     submit: async (event) => {
//         const form = await event.request.formData();
//         const pounds = form.get('weight');
//         const userNotes = form.get('sessionNotes');

//         const data: macroData = {
//             id: String(crypto.randomUUID()),
//             trainingDayType: String(form.get('trainingDayType')),
//             date: String(form.get('date')),
//             calories: Number(form.get('calories')),
//             calorieLimit: Number(form.get('calorieLimit')),
//             protein: Number(form.get('protein')),
//             proteinLimit: Number(form.get('proteinLimit')),
//             carbs: Number(form.get('carbs')),
//             carbsLimit: Number(form.get('carbsLimit')),
//             fat: Number(form.get('fat')),
//             fatLimit: Number(form.get('fatLimit')),
//             weight: pounds ? Number(pounds) : undefined,
//             sessionNotes: userNotes ? String(userNotes) : undefined,
//         };
//         entries.push(data);
//         entries.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
//         return;
//     },
//     edit: async (event) => {
//         const form = await event.request.formData();
//         const pounds = form.get('weight');
//         const userNotes = form.get('sessionNotes');
//         const id = form.get('id');
//         const index = entries.findIndex(entry => entry.id === id);

//         const updatedData: macroData = {
//             id: String(id),
//             trainingDayType: String(form.get('trainingDayType')),
//             date: String(form.get('date')),
//             calories: Number(form.get('calories')),
//             calorieLimit: Number(form.get('calorieLimit')),
//             protein: Number(form.get('protein')),
//             proteinLimit: Number(form.get('proteinLimit')),
//             carbs: Number(form.get('carbs')),
//             carbsLimit: Number(form.get('carbsLimit')),
//             fat: Number(form.get('fat')),
//             fatLimit: Number(form.get('fatLimit')),
//             weight: pounds ? Number(pounds) : undefined,
//             sessionNotes: userNotes ? String(userNotes) : undefined
//         };
//         entries[index] = updatedData;
//     }
// } satisfies Actions;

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
            console.log(docRef);
            console.log(docRef.id);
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

export const load  = async () => {
    return { entries };
}