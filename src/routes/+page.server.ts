import type { Actions } from './$types';
import type { entryData, macroData } from '../lib/types';
import { collection, doc, addDoc, setDoc, deleteDoc} from 'firebase/firestore';
import { db } from '../firebase';

const parseForm = (form: FormData): macroData => {
    const pounds = form.get('weight');
    return {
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
        sessionNotes: form.get('sessionNotes') ? String(form.get('sessionNotes')) : undefined,
    };
};

export const actions = {
    submit: async (event) => {
        const form = await event.request.formData();
        const data: macroData = parseForm(form);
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
        const docId = form.get('docId');
        try {
            const updatedData: entryData = parseForm(form) as entryData;
            await setDoc(doc(db, "macroEntries", docId as string), updatedData);    
            return {
                type: 'success',
                entry: { ...updatedData, docId: docId as string }
            }
        } catch (error) {
            console.error("Error updating document: ", error);
        } return;
    },
    delete: async (event) => {
        const form = await event.request.formData();
        const docId = form.get('docId');
        try {
            await deleteDoc(doc(db, "macroEntries", docId as string));
            return {
                type: 'success',
                docId: docId as string
            }
        } catch (error) {
            console.error("Error deleting document: ", error);
        } return;
    }
} satisfies Actions;
