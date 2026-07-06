<script lang="ts">
    import FullCard from "./FullCard.svelte";
    import EditCard from "./EditCard.svelte";
    import Delete from "./Delete.svelte"
    import AddMealCard from "./AddMealCard.svelte"

    let { entry, changeMode, mode, activeEntryId } = $props();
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

        <!-- Full Card component import with arguments -->
         {#if mode === 'view' && activeEntryId === entry.docId}
            <FullCard {entry} {macroTarget} {mode} {changeMode} />
        {/if}

        
        <!-- Delete verification box -->
        {#if mode === 'delete' && activeEntryId === entry.docId}
            <Delete {entry} {changeMode} {mode}/>
        {/if}

        <!-- Edit entry -->
        {#if mode === 'edit' && activeEntryId === entry.docId}
            <EditCard {entry} {changeMode} {mode}/>
        {/if}

        <!-- Add Meal -->
        {#if mode === 'add' && activeEntryId === entry.docId}
            <AddMealCard {entry} {changeMode} {mode}/>
        {/if}

<article class="card">
        <div class="btn-row top-btn-row">
            <button class="top-btn"onclick={() => {changeMode('edit', entry.docId)}} aria-label="edit entry">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" focusable="false" aria-hidden="true">
                    <!--!Font Awesome Free v7.3.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.-->
                    <path d="M36.4 353.2c4.1-14.6 11.8-27.9 22.6-38.7l181.2-181.2 33.9-33.9c16.6 16.6 51.3 51.3 104 104l33.9 33.9-33.9 33.9-181.2 181.2c-10.7 10.7-24.1 18.5-38.7 22.6L30.4 510.6c-8.3 2.3-17.3 0-23.4-6.2S-1.4 489.3 .9 481L36.4 353.2zm55.6-3.7c-4.4 4.7-7.6 10.4-9.3 16.6l-24.1 86.9 86.9-24.1c6.4-1.8 12.2-5.1 17-9.7L91.9 349.5zm354-146.1c-16.6-16.6-51.3-51.3-104-104L308 65.5C334.5 39 349.4 24.1 352.9 20.6 366.4 7 384.8-.6 404-.6S441.6 7 455.1 20.6l35.7 35.7C504.4 69.9 512 88.3 512 107.4s-7.6 37.6-21.2 51.1c-3.5 3.5-18.4 18.4-44.9 44.9z"/>
                </svg>
            </button>
            <button class='top-btn' onclick={() => {changeMode('delete', entry.docId)}} aria-label="delete entry">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" focusable="false" aria-hidden="true">
                    <!--!Font Awesome Free v7.3.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.-->
                    <path d="M136.7 5.9C141.1-7.2 153.3-16 167.1-16l113.9 0c13.8 0 26 8.8 30.4 21.9L320 32 416 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l96 0 8.7-26.1zM32 144l384 0 0 304c0 35.3-28.7 64-64 64L96 512c-35.3 0-64-28.7-64-64l0-304zm88 64c-13.3 0-24 10.7-24 24l0 192c0 13.3 10.7 24 24 24s24-10.7 24-24l0-192c0-13.3-10.7-24-24-24zm104 0c-13.3 0-24 10.7-24 24l0 192c0 13.3 10.7 24 24 24s24-10.7 24-24l0-192c0-13.3-10.7-24-24-24zm104 0c-13.3 0-24 10.7-24 24l0 192c0 13.3 10.7 24 24 24s24-10.7 24-24l0-192c0-13.3-10.7-24-24-24z"/>
                </svg>
            </button>
        </div>
        <h3>{entry.trainingDayType}</h3>
        <p>{new Date(entry.date).toLocaleDateString('en-US', { timeZone: 'UTC' })}</p>
        <p>Calories: {entry.calories} / {entry.calorieLimit}</p>
        <p>Protein: {entry.protein}g / {entry.proteinLimit}g</p>

        <!-- Calories Status -->
        {#if entry.calories >= entry.calorieLimit * .95 && entry.calories <= entry.calorieLimit * 1.05}
            <p>Calories in range <span class='check'>✔</span></p>
        {:else if entry.calories < entry.calorieLimit * .95}
            <p>Calories below range <span class='caution'>!</span></p>
        {:else}
            <p>Calories over limit <span class='x-mark'>!</span></p>
        {/if}
        <!-- Macro Status ⭐⭐⭐ -->
        {#if macroTarget === 3}
            <p>Macros Rating <span class='stars'>⭐⭐⭐</span></p>
        {:else if macroTarget === 2}
            <p>Macros Rating <span class='stars'>⭐⭐</span></p>
        {:else}
            <p>Macros Rating <span class='stars'>⭐</span></p>
        {/if}
        
        <div class='btn-row bottom-btn-row'>
            <button class='full-view-btn bottom-btn' onclick={() => {changeMode('view', entry.docId)}}>Full View</button>
            <button class="add-btn bottom-btn"onclick={() => {changeMode('add', entry.docId)}}>Add Meal</button>
            
        </div>

</article>
        
<style lang="scss">
    .card {
        background-color: var(--secondary-bg);
        border-radius: 2px;
        border: 1px solid var(--border-color);
        padding: 20px;
        display: flex;
        justify-content: space-evenly;
        align-items: start;
        flex-direction: column;
        gap: 10px;
        padding: 30px;
        width: 100%;
        max-width: 400px;
        min-height: 375px;
        box-shadow: 6px 6px 10px var(--shadow);
        animation: fadeInUp 0.2s ease-in-out;
    }

    h3 {
        color: var(--accent-text-color);
        font-family: var(--primary-font);
        font-size: 1.25rem;
        margin-bottom: 10px;
    }
    
    p {
        color: var(--primary-text-color);
        font-family: var(--secondary-font);
        font-size: 1rem;
    }

    .btn-row {
        display: flex;
        width: 100%;
    }

    .top-btn-row {
        justify-content: flex-end;
        gap: 20px;
    }

    .bottom-btn-row {
        margin-top: 15px;
        gap: 10px;
    }

    .bottom-btn {
        display: block;
        border: none;
        border-radius: 2px;
        font-family: var(--primary-font);
        font-weight: 500;
        font-size: 0.75rem;
        padding: 3px 5px;
        color: var(--secondary-bg);
        cursor: pointer;
    }

    .top-btn {
        border: none;
        background-color: transparent;
        display: flex;
        align-items: center;
        cursor: pointer;

        svg, path {
            fill: var(--primary-text-color);
            transition: all 0.2s ease-in-out;
            cursor: pointer;
            width: 10px;
            transition: all 0.2s ease-in-out;
            opacity: 0.9;
        }

        &:hover {            
            svg {
                opacity: 0.6;
            }
        }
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

    .edit-btn, .add-btn {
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
        font-size: 1.25rem;
        margin-left: 5px;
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

    .stars {
        margin-left: 5px;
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
        font-size: 1.25rem;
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