<script lang='ts'>
	import { enhance } from "$app/forms";
    import { entries } from "../firebase";

    let { entry, changeMode, mode } = $props();
    let textarea!: HTMLTextAreaElement;

    function autoResize() {
        textarea.style.height = "auto";
        textarea.style.height = textarea.scrollHeight + "px";
    }

    const handleEnhance = () => {
        return async ({ result, formElement }: { result: any; formElement: HTMLFormElement }) => {
            if (result.type === 'success') {
                entries.update((currentEntries) => {
                    const updatedEntries = currentEntries.map((e) => {
                        if (e.docId === entry.docId) {
                            return { ...e, ...result.data.entry };
                        }
                        return e;
                    });
                    return updatedEntries.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
                });
                formElement.reset();
                changeMode(null);
            }
        }
    }

    $effect(() => {
        if (textarea && mode === 'edit') {
        autoResize();
        }
    });
</script>

    
<div class='edit-wrapper {mode === 'edit' ? "show" : ""}'>
    <button class='x-button' onclick={() => changeMode(null)}>X</button>
    <h3>Edit <span>{entry.trainingDayType}</span></h3>
    <form method="POST" action="?/edit" use:enhance={handleEnhance}>
    <input type="hidden" name="docId" value={entry.docId} />
    <input type="hidden" name="authorId" value={entry.authorId} />
    <label for="training-day-type">Type of Training Day (weights, cardio, etc.):</label>
    <input type="text" value={entry.trainingDayType} id="training-day-type" name="trainingDayType" required={true} maxlength="50"/>
    <label for="date">Date:</label>
    <input type="date" value={entry.date} id="date" name="date" required={true} />
    <div class="input-row">
        <div class='label-and-input'>
            <label for="calories">Calories:</label>
            <input type="number" value={entry.calories} id="calories" name="calories" required={true} />
        </div>
        <div class='label-and-input'>
            <label for="calorie-limit">Calorie Limit:</label>
            <input type="number" value={entry.calorieLimit} id="calorie-limit" name="calorieLimit" required={true} />
        </div>
    </div>
    <div class='input-row'> 
        <div class='label-and-input'>
            <label for="protein">Protein (g):</label>
            <input type="number" value={entry.protein} id="protein" name="protein" required={true} />
        </div>
        <div class='label-and-input'>
            <label for="protein-limit">Protein Limit (g):</label>
            <input type="number" value={entry.proteinLimit} id="protein-limit" name="proteinLimit" required={true} />
        </div>
    </div>
    <div class="input-row">
        <div class='label-and-input'>
            <label for="carbs">Carbs (g):</label>
            <input type="number" value={entry.carbs} id="carbs" name="carbs" required={true} />
        </div>
        <div class='label-and-input'>
            <label for="carbs-limit">Carbs Limit (g):</label>
            <input type="number" value={entry.carbsLimit} id="carbs-limit" name="carbsLimit" required={true} />
        </div>
    </div>
    <div class='input-row'>
        <div class='label-and-input'>
            <label for="fat">Fat (g):</label>
            <input type="number" value={entry.fat} id="fat" name="fat" required={true} />
        </div>
        <div class='label-and-input'>
            <label for="fat-limit">Fat Limit (g):</label>
            <input type="number" value={entry.fatLimit} id="fat-limit" name="fatLimit" required={true} />
        </div>
    </div>

    <label for="weight">Current weight (lbs., optional):</label>
    <input type="number" value={entry.weight} id="weight" name="weight" />
    <label for="workout">Session Notes (workout information, etc.):</label>
    <textarea id="workout" name="sessionNotes" bind:this={textarea} oninput={autoResize} maxlength="500">{entry.sessionNotes}</textarea>
    <button type="submit" class="edit-btn">Edit Entry</button>
</form>
</div>

<style lang="scss">

    .edit-wrapper {
        display: none;
        justify-content: center;
        align-items: center;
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
    
    span {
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
        align-items: center;
        justify-content: center;
        flex-direction: row;
        gap: 10px;
    }

    .input-row > .label-and-input {
        position: relative;
        width: 50%;
    } 

    textarea {
        min-height: 20px;
        max-width: 100%;
    }

    .edit-btn {
        font-family: 'Inter', sans-serif;
        background-color: var(--accent-text-color);
        color: var(--primary-bg);
        border: none;
        border-radius: 2px;
        padding: 3px 10px;
        font-size: 0.875rem;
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