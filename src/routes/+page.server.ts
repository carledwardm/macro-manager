import type { Actions } from './$types';

    export const actions = {
        submit: async (event) => {
            const data = await event.request.formData();
            console.log(data);
            return;
        }
    } satisfies Actions;