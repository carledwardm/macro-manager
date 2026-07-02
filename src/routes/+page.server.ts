import type { Actions } from './$types';
import type { entryData, macroData } from '../lib/types';
import { collection, doc, addDoc, setDoc} from 'firebase/firestore';
import { db } from '../firebase';
import { entries } from '../firebase';
import { get } from 'svelte/store';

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
    edit: async (event) => {
        const form = await event.request.formData();
        const pounds = form.get('weight');
        const userNotes = form.get('sessionNotes');
        const docId = form.get('docId');
        const entriesArray = get(entries);
        try {
             const index = entriesArray.findIndex(entry => entry.docId === docId);
            const updatedData: entryData = {
            docId: String(docId),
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
            sessionNotes: userNotes ? String(userNotes) : undefined
        };
            entriesArray[index] = updatedData;
            entries.set(entriesArray);
            const res = await setDoc(doc(db, "macroEntries", docId as string), updatedData);
            console.log("Document successfully updated!", res);
            return {
                type: 'success',
            }
        } catch (error) {
            console.error("Error updating document: ", error);
        } return;
    }
        // delete: async (event) => {
        //     // PENDING DELETE LOGIC
        // }
} satisfies Actions;
