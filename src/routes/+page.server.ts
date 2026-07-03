import type { Actions } from './$types';
import type { entryData, macroData, mealData } from '../lib/types';
import { collection, doc, addDoc, setDoc, deleteDoc, updateDoc, getDocs, increment, writeBatch } from 'firebase/firestore';
import { db } from '../firebase';

// Parse add/edit whole entry forms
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

// Parse meal form
const parseMeal = (form: FormData): mealData => {
    return {
        authorId: String(form.get('authorId')),
        entryId: String(form.get('entryId')),
        mealTitle: String(form.get('mealTitle')),
        calories: Number(form.get('calories')),
        protein: Number(form.get('protein')),
        carbs: Number(form.get('carbs')),
        fat: Number(form.get('fat')),
    };
};

const parseDeleteMeal = (form: FormData) => {
    return {
        mealId: String(form.get('mealId')),
        entryId: String(form.get('entryId')),
        calories: Number(form.get('calories')),
        protein: Number(form.get('protein')),
        carbs: Number(form.get('carbs')),
        fat: Number(form.get('fat')),
    }    
}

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
    addMeal: async (event) => {
        const form = await event.request.formData();
        try {
            const mealData: mealData = parseMeal(form) as mealData;
            const parentDocRef = doc(db, 'macroEntries', mealData.entryId);
            const subCollectionRef = collection(db, "macroEntries", mealData.entryId, "meals");
            // Submit meal to subcollection
            const docRef = await addDoc(subCollectionRef, {
                ...mealData,
            })  
            // Update database totals for each macro
            await updateDoc(parentDocRef, {
                calories: increment(mealData.calories),
                protein: increment(mealData.protein),
                carbs: increment(mealData.carbs),
                fat: increment(mealData.fat),
            })
            return {
                type: 'success',
                mealData: { ...mealData, mealId: docRef.id }
            }
        } catch (error) {
            console.error("Error submitting meal data: ", error);
        } return;
    },
    delete: async (event) => {
        const form = await event.request.formData();
        const docId = form.get('docId');
        const mealsRef = collection(db, "macroEntries", docId as string, "meals");
        const mealsSnapshot = await getDocs(mealsRef);
        const batch = writeBatch(db);
        mealsSnapshot.forEach((document) => {
            batch.delete(document.ref);
        })
        try {
            batch.delete(doc(db, "macroEntries", docId as string));
            await batch.commit();
            return {
                type: 'success',
                docId: docId as string
            }
        } catch (error) {
            console.error("Error deleting document: ", error);
        } return;
    },
    deleteMeal: async(event) => {
        const form = await event.request.formData();
        const mealData = parseDeleteMeal(form);
        const parentDocRef = doc(db, 'macroEntries', mealData.entryId);
        try {
            const mealDocRef = doc(db, "macroEntries", mealData.entryId, "meals", mealData.mealId);
            await deleteDoc(mealDocRef);
            await updateDoc(parentDocRef, {
                calories: increment(-mealData.calories),
                protein: increment(-mealData.protein),
                carbs: increment(-mealData.carbs),
                fat: increment(-mealData.fat),
            })
            return {
                type: "success",
                mealId: mealData.mealId,
                entryId: mealData.entryId,
                macros: {
                    calories: mealData.calories,
                    protein: mealData.protein,
                    carbs: mealData.carbs,
                    fat: mealData.fat,
                }
            }
        } catch (error) {
            console.error("Error deleting meal", error);
        }
    }
} satisfies Actions;
