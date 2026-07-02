<script lang="ts">
    import FullCard from "./FullCard.svelte";
    import EditCard from "./EditCard.svelte";

    let { entry, onDelete, changeMode, mode, activeEntryId } = $props();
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
        <button class="edit-btn"onclick={() => {changeMode('edit', entry.docId)}}>Edit</button>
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
        
        <div class='btn-row'>
            <button class='full-view-btn' onclick={() => {changeMode('view', entry.docId)}}>Full View</button>
            <button class='delete-btn' onclick={() => {changeMode('delete', entry.docId)}}>Delete</button>
        </div>

        <!-- Full Card component import with arguments -->
         {#if mode === 'view' && activeEntryId === entry.docId}
            <FullCard {entry} {macroTarget} {mode} {changeMode} {activeEntryId}/>
        {/if}
        
        <!-- Delete verification box -->
        {#if mode === 'delete' && activeEntryId === entry.docId}
        <div class='confirm-delete {mode === 'delete' ? 'show' : ''}'>
            <button class='x-button' onclick={() => changeMode(null, null)}>X</button>
            <p>Are you sure you want to delete this entry?</p>
            <p>{entry.trainingDayType} - {entry.date}</p>
            <button class='delete-btn' onclick={() => {
                onDelete(entry.id);
                changeMode(null, null);
            }}>Delete Entry</button>
        </div>
        {/if}

        <!-- Edit entry -->
        {#if mode === 'edit' && activeEntryId === entry.docId}
        {console.log('editing entry with id:', entry.docId)}
            <EditCard {entry} {changeMode} {mode}/>
        {/if}

</article>

<style lang="scss">
    .card {
        background-color: var(--secondary-bg);
        border-radius: 5px;
        padding: 20px;
        display: flex;
        justify-content: center;
        align-items: start;
        flex-direction: column;
        gap: 10px;
        padding: 25px;
        width: 100%;
        max-width: 400px;
        min-height: 375px;
        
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
        font-size: 12px;
        padding: 5px 10px;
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
        transition: all 0.2s ease-in-out;

        &:hover {
            color: var(--primary-text-color);
            background-color: transparent;
        }

        &:active {
            background-color: var(--x-mark);
            color: var(--primary-text-color);
        }
    }

    .edit-btn {
        color: var(--secondary-bg);
        background-color: var(--primary-text-color);
        border: 2px solid var(--primary-text-color);
        transition: all 0.2s ease-in-out;

        &:hover {
            color: var(--primary-text-color);
            background-color: transparent;
            border-color: var(--secondary-bg);
        }

        &:active {
            background-color: var(--accent-text-color);
            color: var(--secondary-bg);
            border-color: var(--accent-text-color);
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

    .confirm-delete {
        display: none;
        width: 95%;
        max-width: 350px;
        height: 250px;
        justify-content: center;
        align-items: flex-start;
        flex-direction: column;
        gap: 15px;
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background-color: var(--secondary-bg);
        border: 2px solid var(--accent-text-color);
        border-radius: 5px;
        padding: 25px;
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

    .confirm-delete > .delete-btn {
        margin-top: 25px;
    }
</style>