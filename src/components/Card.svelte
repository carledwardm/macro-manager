<script lang="ts">
    import FullCard from "./FullCard.svelte";
    import type { macroData } from "$lib/types";

    let { entry, onDelete } = $props();
    let showFullCard = $state(false);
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

        <FullCard {entry} {macroTarget} {showFullCard} onclose={() => showFullCard = false}/>
        <div class='btn-row'>
            <button class='full-view-btn' onclick={() => showFullCard = !showFullCard}>Full View</button>
            <button class='delete-btn' onclick={() => onDelete(entry.id)}>Delete Entry</button>
        </div>      
</article>

<style lang="scss">
    .card {
        background-color: var(--secondary-bg);
        border-radius: 5px;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        padding: 20px;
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
        font-family: var(--secondary-font);
        font-size: 1rem;
    }

    .btn-row {
        display: flex;
        gap: 10px;
    }

    button {
        display: block;
        border: none;
        border-radius: 5px;
        font-family: var(--primary-font);
        font-weight: bold;
        font-size: 14px;
        padding: 5px;
        color: var(--secondary-bg);
        cursor: pointer;
    }

    .full-view-btn {
        color: var(--secondary-bg);
        border: 2px solid var(--accent-text-color);
        background-color: var(--accent-text-color);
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

    .delete-btn {
        color: var(--x-mark);
        background-color: transparent;
        border: 2px solid var(--x-mark);
        transition: color 0.2s ease-in-out, background-color 0.2s ease-out;

        &:hover {
            color: var(--primary-text-color);
            background-color: transparent;
        }

        &:active {
            background-color: var(--x-mark);
            color: var(--primary-text-color);
            transition: color 0.2s ease-in-out, background-color 3s ease-in;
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