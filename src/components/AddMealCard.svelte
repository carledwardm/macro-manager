<script lang='ts'>
	import { enhance } from "$app/forms";
    import { entries, meals } from "../firebase";

    let { entry, changeMode, mode } = $props();
    let textarea!: HTMLTextAreaElement;

    let caloriesInput = $state(0);
    let calorieTotal = $derived(caloriesInput + entry.calories);
    let proteinInput = $state(0);
    let proteinTotal = $derived(proteinInput + entry.protein);
    let carbsInput = $state(0);
    let carbsTotal = $derived(carbsInput + entry.carbs);
    let fatInput = $state(0);
    let fatTotal = $derived(fatInput + entry.fat);

    function autoResize() {
        textarea.style.height = "auto";
        textarea.style.height = textarea.scrollHeight + "px";
    }

    const handleEnhance = () => {
        return async ({ result, formElement }: { result: any; formElement: HTMLFormElement }) => {
            if (result.type === 'success') {
                const mealData = result.data.mealData;
                entries.update((currentEntries) => {
                    const updatedEntries = currentEntries.map((e) => {
                        if (e.docId === entry.docId) {
                            let updatedEntry = {...e};
                            updatedEntry.calories += mealData.calories;
                            updatedEntry.protein += mealData.protein;
                            updatedEntry.carbs += mealData.carbs;
                            updatedEntry.fat += mealData.fat;
                            formElement.reset();
                            changeMode(null);
                            return { ...updatedEntry };
                        }
                        return e;
                    });
                    return updatedEntries;
                });
                meals.update((currentMeals) => [...currentMeals, mealData])
                
            }
        }
    }

    $effect(() => {
        if (textarea && mode === 'add') {
        autoResize();
        }
    });
</script>

<div class='add-wrapper {mode === 'add' ? "show" : ""}'>
    <button class='x-button' onclick={() => changeMode(null)}>X</button>
    <h3>Add Meal Info</h3>
    <p class='meal-title'>{entry.trainingDayType}</p>
    <form method="POST" action="?/addMeal" use:enhance={handleEnhance}>
    <input type="hidden" name="entryId" value={entry.docId} />
    <input type="hidden" name="authorId" value={entry.authorId} />
    <!-- Add title of meal -->
    <label for='meal-title'>Meal Title</label>
    <input type="text" id="meal-title" name="mealTitle" required={true} maxlength="50"/>
    <div class="input-row">
        <div class='input-container'>
            <label for="calories">Calories:</label>
            <input type="number" bind:value={caloriesInput} id="calories" name="calories" required={true} />
        </div>
        <div class='count-container'>
            <!-- Display new total before submission -->
             <p class='count'>{calorieTotal}</p>
        </div>
    </div>
    <div class='input-row'> 
        <div class='input-container'>
            <label for="protein">Protein (g):</label>
            <input type="number" bind:value={proteinInput} id="protein" name="protein" required={true} />
        </div>
        <div class='count-container'>
            <!-- Display new total before submission -->
            <p class='count'>{proteinTotal}</p>
        </div>
    </div>
    <div class="input-row">
        <div class='input-container'>
            <label for="carbs">Carbs (g):</label>
            <input type="number" bind:value={carbsInput} id="carbs" name="carbs" required={true} />
        </div>
        <div class='count-container'>
            <!-- Display new total before submission -->
            <p class='count'>{carbsTotal}</p>
        </div>
    </div>
    <div class='input-row'>
        <div class='input-container'>
            <label for="fat">Fat (g):</label>
            <input type="number" bind:value={fatInput} id="fat" name="fat" required={true} />
        </div>
        <div class='count-container'>
        <!-- Display new total before submission -->
            <p class='count'>{fatTotal}</p>
        </div>
    </div>
    <button type="submit" class="add-btn">Add Meal</button>
</form>
</div>

<style lang="scss">

    .add-wrapper {
        display: none;
        justify-content: center;
        align-items: flex-start;
        flex-direction: column;
        width: 100%;
        max-width: 600px;
        background-color: var(--secondary-bg);
        padding: 30px;
        border-radius: 2px;
        border: 1px solid  var(--border-color);
        box-shadow: 6px 6px 10px var(--shadow);
        z-index: 100;
        animation: fadeInUp 0.2s ease-in-out;
    }

    h3 {
        font-family: var(--primary-font);
        font-size: 1.25rem;
        color: var(--primary-text-color);
        text-align: left;
        width: 100%;
        margin-bottom: 25px;
    }

    .meal-title {
        color: var(--accent-text-color);
        font-family: var(--primary-font);
        font-weight: bold;
        font-size: 1.15rem;
        margin-bottom: 15px;
    }
    .count {
        font-family: var(--secondary-font);
        font-size: 1rem;
        font-weight: bold;
        color: var(--accent-text-color);
    }

    form {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        width: 100%;
        max-width: 600px;
        height: auto;
    }

    label {
        font-family: var(--secondary-font);
        color: var(--primary-text-color);
        text-align: left;
        width: 100%;
    }

    input, textarea {
        background-color: var(--form-input-color);
        color: white;
        outline: none;
        border: none;
        border-radius: 2px;
        width: 100%;
        padding: 2px 10px;
        font-family: var(--secondary-font);
        margin: 10px 0;
    }

    .input-row {
        position: relative;
        width: 100%;
        display: flex;
        align-items: flex-end;
        justify-content: flex-start;
        flex-direction: row;
        gap: 10px;
    }

    .input-container {
        position: relative;
        width: 100%;
    }

    .count-container {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 100px;
        height: 44px;
    }

    textarea {
        min-height: 20px;
        max-width: 100%;
    }

    .add-btn {
        font-family: 'Inter', sans-serif;
        background-color: var(--accent-text-color);
        color: var(--primary-bg);
        border: none;
        border-radius: 2px;
        padding: 3px 10px;
        font-size: 0.875rem;
        cursor: pointer;
        font-weight: 500;
        width: 100%;    
        margin-top: 25px;
        transition: all 0.2s ease-in-out;

        &:hover {
            color: var(--primary-text-color);
            background-color: transparent;
            border-color: var(--secondary-bg);
        }

        &:active {
            background-color: var(--primary-text-color);
            border-color: var(--primary-text-color);
            color: var(--secondary-bg);
        }
    }

    .x-button {
        background-color: transparent;
        border: none;
        font-family: var(--primary-font);
        color: var(--primary-text-color);
        font-weight: bold;
        font-size: 1.25rem;
        margin-left: auto;
        margin-top: 0;
        text-align: right;
        cursor: pointer;
        transition: color 0.2s ease-in-out;

        &:hover {
            color: var(--accent-text-color);
        }
    }

    .show {
        display: flex;
    }

</style>