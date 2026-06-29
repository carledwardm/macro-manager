<script>
    let { entry } = $props();

    let macroTarget = $derived.by(() =>{
        let count = 0
         if (entry.protein >= entry.proteinLimit - 10 && entry.protein <= entry.proteinLimit + 10) {
        count++;
    }
    if(entry.carbs >= entry.carbsLimit -10 && entry.carbs <= entry.carbsLimit + 10) {
        count++;
    }
    if(entry.fat >= entry.fatLimit - 10 && entry.fat <= entry.fatLimit + 10) {
        count++;
    }
    return count;
    });
</script>

<article class="card">
    <h3>{entry.trainingDayType}</h3>
    <p>{new Date(entry.date).toLocaleDateString('en-US', { timeZone: 'UTC' })}</p>
    <p>Calories: {entry.calories} / {entry.calorieLimit}</p>
    <p>Protein: {entry.protein}g / {entry.proteinLimit}g</p>
    <p>Carbs: {entry.carbs}g / {entry.carbsLimit}g</p>
    <p>Fat: {entry.fat}g / {entry.fatLimit}g</p>
    <!-- Calories Status 🟢🔵🔴 -->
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
</article>

<style>
    .card {
        background-color: var(--secondary-bg);
        border: 1px solid var(--border-color);
        border-radius: 8px;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        padding: 20px;
        margin: 10px auto;
        width: 325px;
        display: flex;
        justify-content: center;
        align-items: start;
        flex-direction: column;
        gap: 10px;
        padding: 25px;
    }

    h3 {
        color: var(--accent-text-color);
        font-family: var(--primary-font);
        font-size: 1.5rem;
    }
    
    p {
        color: var(--primary-text-color);
        font-family: var(--primary-font);
        font-size: 1rem;
    }
</style>