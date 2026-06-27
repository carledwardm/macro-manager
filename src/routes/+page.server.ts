import type { Actions } from './$types';
import type { macroData } from '../lib/types';

    export const actions = {
        submit: async (event) => {
            const form = await event.request.formData();
            const pounds = form.get('weight');
            const userNotes = form.get('sessionNotes');

            const data: macroData = {
                trainingDayType: String(form.get('trainingDayType')),
                calories: Number(form.get('calories')),
                protein: Number(form.get('protein')),
                carbs: Number(form.get('carbs')),
                fat: Number(form.get('fat')),
                weight: pounds ? Number(pounds) : undefined,
                sessionNotes: userNotes ? String(userNotes) : undefined
            };
            console.log(data);
            return;
        }
    } satisfies Actions;