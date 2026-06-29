<script lang="ts">
    let text = $state("");
    let textarea!: HTMLTextAreaElement;

    function autoResize() {
        textarea.style.height = "auto";
        textarea.style.height = textarea.scrollHeight + "px";
    }
</script>

<form method="POST" action="?/submit">
    <label for="training-day-type">Type of Training Day (weights, cardio, etc.):</label>
    <input type="text" id="training-day-type" name="trainingDayType" required={true} />
    <label for="date">Date:</label>
    <input type="date" id="date" name="date" required={true} />
    <div class="input-row">
        <div class='label-and-input'>
            <label for="calories">Calories:</label>
            <input type="number" id="calories" name="calories" required={true} />
        </div>
        <div class='label-and-input'>
            <label for="calorie-limit">Calorie Limit:</label>
            <input type="number" id="calorie-limit" name="calorieLimit" required={true} />
        </div>
    </div>
    <div class='input-row'> 
        <div class='label-and-input'>
            <label for="protein">Protein (g):</label>
            <input type="number" id="protein" name="protein" required={true} />
        </div>
        <div class='label-and-input'>
            <label for="protein-limit">Protein Limit (g):</label>
            <input type="number" id="protein-limit" name="proteinLimit" required={true} />
        </div>
    </div>
    <div class="input-row">
        <div class='label-and-input'>
            <label for="carbs">Carbs (g):</label>
            <input type="number" id="carbs" name="carbs" required={true} />
        </div>
        <div class='label-and-input'>
            <label for="carbs-limit">Carbs Limit (g):</label>
            <input type="number" id="carbs-limit" name="carbsLimit" required={true} />
        </div>
    </div>
    <div class='input-row'>
        <div class='label-and-input'>
            <label for="fat">Fat (g):</label>
            <input type="number" id="fat" name="fat" required={true} />
        </div>
        <div class='label-and-input'>
            <label for="fat-limit">Fat Limit (g):</label>
            <input type="number" id="fat-limit" name="fatLimit" required={true} />
        </div>
    </div>

    <label for="weight">Current weight (lbs., optional):</label>
    <input type="number" id="weight" name="weight" />
    <label for="workout">Session Notes (workout information, etc.):</label>
    <textarea id="workout" name="sessionNotes" bind:this={textarea} bind:value={text} oninput={autoResize}></textarea>
    <button type="submit">Add Entry</button>
</form>

<style>
    form {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        width: 100%;
        max-width: 600px;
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
        width: 100%;
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 10px;
    }

    .input-row > .label-and-input {
        width: 50%;
    }

    textarea {
        min-height: 20px;
        max-width: 100%;
    }

    button {
        font-family: 'Inter', sans-serif;
        background-color: var(--accent-text-color);
        color: var(--primary-bg);
        border: none;
        border-radius: 2px;
        padding: 5px 10px;
        font-size: 18px;
        font-weight: bold;
        width: 100%;
        margin-top: 25px;
    }
</style>