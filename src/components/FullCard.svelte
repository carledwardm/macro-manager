<script>
    let {entry, macroTarget, showFullCard } = $props();
</script>

<article class={showFullCard ? 'show' : ''}>
    <h3>{entry.trainingDayType}</h3>
    <p>{new Date(entry.date).toLocaleDateString('en-US', { timeZone: 'UTC' })}</p>
    <p>Calories: {entry.calories} / {entry.calorieLimit}</p>
    <p>Protein: {entry.protein}g / {entry.proteinLimit}g</p>
    <p>Carbs: {entry.carbs}g / {entry.carbsLimit}g</p>
    <p>Fat: {entry.fat}g / {entry.fatLimit}g</p>
    {#if entry.calories >= entry.calorieLimit * .95 && entry.calories <= entry.calorieLimit * 1.05}
        <p>🟢 Calories in range</p>
    {:else if entry.calories < entry.calorieLimit * .95}
        <p>🔵 Calories below range</p>
    {:else}
        <p>🔴 Calories over limit</p>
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

<style>
    article {
        background-color: var(--secondary-bg);
        border: 1px solid var(--border-color);
        border-radius: 8px;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        display: none;
        justify-content: center;
        align-items: start;
        flex-direction: column;
        gap: 10px;
        padding: 25px;
        width: 600px;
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
    }

    .show {
        display: flex;
    }
</style>