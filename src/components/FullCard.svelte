<script>
    let {entry, macroTarget, changeMode, mode, activeEntryId } = $props();
</script>

<article class={mode === 'view' ? "show" : ""}>
    <button class='x-button' onclick={() => changeMode(null, null)}>X</button>
    <h3>{entry.trainingDayType}</h3>
    <p>{new Date(entry.date).toLocaleDateString('en-US', { timeZone: 'UTC' })}</p>
    <p>Calories: {entry.calories} / {entry.calorieLimit}</p>
    <p>Protein: {entry.protein}g / {entry.proteinLimit}g</p>
    <p>Carbs: {entry.carbs}g / {entry.carbsLimit}g</p>
    <p>Fat: {entry.fat}g / {entry.fatLimit}g</p>

    <!-- Calories Status -->
    {#if entry.calories >= entry.calorieLimit * .95 && entry.calories <= entry.calorieLimit * 1.05}
        <p><span class='check'>✔</span> Calories in range</p>
    {:else if entry.calories < entry.calorieLimit * .95}
        <p><span class='caution'>!</span> Calories below range</p>
    {:else}
        <p><span class='x-mark'>!</span> Calories over limit</p>
    {/if}

    <!-- Macro Status ⭐⭐⭐ -->
     {#if macroTarget === 3}
        <p>⭐⭐⭐ Macros Rating</p>
    {:else if macroTarget === 2}
        <p>⭐⭐ Macros Rating</p>
    {:else}
        <p>⭐ Macros Rating</p>
    {/if}
    <p>Weight: {entry.weight > 0 ? entry.weight : "Not Provided"}</p>
    <p>Notes: {entry.sessionNotes}</p>
</article>

<style lang="scss">
    article {
        background-color: var(--secondary-bg);
        border: 2px solid var(--border-color);
        border-radius: 5px;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        display: none;
        justify-content: center;
        align-items: start;
        flex-direction: column;
        flex-wrap: wrap;
        gap: 10px;
        padding: 25px;
        width: 95%;
        max-width: 600px;
        min-height: 450px;
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
    }

    h3 {
        color: var(--accent-text-color);
        font-family: var(--primary-font);
        font-size: 1.5rem;
    }
    
    p {
        color: var(--primary-text-color);
        font-family: var(--secondary-font);
        font-size: 1rem;
        width: 100%;
        text-wrap: wrap;
        word-wrap: break-word;
    }

    .show {
        display: flex;
    }

    .x-button {
        background-color: transparent;
        border: none;
        font-family: var(--primary-font);
        color: var(--primary-text-color);
        font-weight: bold;
        font-size: 20px;
        margin-left: auto;
        text-align: right;
        cursor: pointer;
        transition: color 0.2s ease-in-out;

        &:hover {
            color: var(--accent-text-color);
        }
    }

    .check, .caution, .x-mark {
        font-family: var(--primary-font);
        font-size: 20px;
        margin-right: 5px;
    }

    .check {
        color: var(--accent-text-color)
    }

    .caution {
        color: var(--caution-mark);
    }

    .x-mark {
        color: var(--x-mark);
    }

</style>