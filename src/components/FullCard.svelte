<script lang='ts'>
	import { enhance } from "$app/forms";
    import { entries, meals } from "../firebase"
    let {entry, macroTarget, changeMode, mode } = $props();

    const handleDelete = async() => {
        return async ({ result }: { result: any }) => {
            if (result.type === "success") {
                const updatedMeals = $meals.filter((meal) => meal.mealId !== result.data.mealId);
                const macros = result.data.macros;
                meals.set(updatedMeals);
                entries.update((e) => {
                    return e.map((entry) => {
                        if (entry.docId === result.data.entryId) {
                            return {
                                ...entry,
                                calories: entry.calories - macros.calories,
                                protein: entry.protein - macros.protein,
                                carbs: entry.carbs - macros.carbs,
                                fat: entry.fat - macros.fat,
                            }
                        }
                        return entry
                    })
                })
            }
        }
    }
</script>

<article class={mode === 'view' ? "show" : ""}>
    <button class='x-button' onclick={() => changeMode(null, null)}>X</button>
    <h3>{entry.trainingDayType}</h3>
    <p>{new Date(entry.date).toLocaleDateString('en-US', { timeZone: 'UTC' })}</p>
    <p>Calories: {entry.calories} / {entry.calorieLimit}</p>
    <p>Protein: {entry.protein}g / {entry.proteinLimit}g</p>
    <p>Carbs: {entry.carbs}g / {entry.carbsLimit}g</p>
    <p>Fat: {entry.fat}g / {entry.fatLimit}g</p>

    <!-- Meals Display -->
    <h4>Logged Meals</h4>
    <ul>
        {#each $meals as meal, i (i)}
            {#if meal.entryId === entry.docId }
                <li>
                    <div class="title-btn-box">
                        <p class="meal-title">
                            {meal.mealTitle}
                        </p>
                        <!-- Delete meals -->
                        <form method='POST' use:enhance={handleDelete} action="?/deleteMeal" class="delete-meal">
                            <input type="hidden" name="mealId" value={meal.mealId}/>
                            <input type="hidden" name="entryId" value={meal.entryId} />
                            <input type="hidden" name="calories" value={meal.calories} />
                            <input type="hidden" name="protein" value={meal.protein} />
                            <input type="hidden" name="carbs" value={meal.carbs} />
                            <input type="hidden" name="fat" value={meal.fat} />
                            <button type="submit" aria-label="delete meal">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" focusable="false" aria-hidden="true">
                                    <!--!Font Awesome Free v7.3.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.-->
                                    <path d="M136.7 5.9C141.1-7.2 153.3-16 167.1-16l113.9 0c13.8 0 26 8.8 30.4 21.9L320 32 416 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l96 0 8.7-26.1zM32 144l384 0 0 304c0 35.3-28.7 64-64 64L96 512c-35.3 0-64-28.7-64-64l0-304zm88 64c-13.3 0-24 10.7-24 24l0 192c0 13.3 10.7 24 24 24s24-10.7 24-24l0-192c0-13.3-10.7-24-24-24zm104 0c-13.3 0-24 10.7-24 24l0 192c0 13.3 10.7 24 24 24s24-10.7 24-24l0-192c0-13.3-10.7-24-24-24zm104 0c-13.3 0-24 10.7-24 24l0 192c0 13.3 10.7 24 24 24s24-10.7 24-24l0-192c0-13.3-10.7-24-24-24z"/>
                                </svg>
                            </button>
                        </form>
                    </div>
                    <p class="meal-macro">Calories: {meal.calories}</p>
                    <p class="meal-macro">Protein: {meal.protein}</p>
                    <p class="meal-macro">Carbs: {meal.carbs}</p>
                    <p class="meal-macro">Fat: {meal.fat}</p>
                </li>
            {/if}
        {/each}
    </ul>

    <!-- Calories Status -->
    {#if entry.calories >= entry.calorieLimit * .95 && entry.calories <= entry.calorieLimit * 1.05}
        <p>Calories in range <span class='check'>✔</span></p>
    {:else if entry.calories < entry.calorieLimit * .95}
        <p> Calories below range <span class='caution'>!</span></p>
    {:else}
        <p> Calories over limit <span class='x-mark'>!</span></p>
    {/if}

    <!-- Macro Status ⭐⭐⭐ -->
     {#if macroTarget === 3}
        <p>Macros Rating <span class='stars'>⭐⭐⭐</span></p>
    {:else if macroTarget === 2}
        <p>Macros Rating <span class='stars'>⭐⭐</span></p>
    {:else}
        <p>Macros Rating <span class='stars'>⭐</span></p>
    {/if}
    <p>Weight: {entry.weight > 0 ? entry.weight : "Not Provided"}</p>
    <p>Notes: {entry.sessionNotes}</p>
</article>

<style lang="scss">
    article {
        background-color: var(--secondary-bg);
        border: 1px solid var(--border-color);
        border-radius: 2px;
        box-shadow: 6px 6px 10px var(--shadow);
        display: none;
        justify-content: center;
        align-items: start;
        flex-direction: column;
        flex-wrap: wrap;
        gap: 10px;
        padding: 30px;
        margin-top: 50px;
        width: 95%;
        max-width: 600px;
        min-height: 450px;
        position: fixed;
        top: 10vh;
        left: 50%;
        transform: translate(-50%);
        z-index: 100;
    }

    h3 {
        color: var(--accent-text-color);
        font-family: var(--primary-font);
        font-size: 1.5rem;
        margin-bottom: 10px;
    }

    h4 {
        font-family: var(--primary-font);
        font-size: 1.2rem;
        color: var(--primary-text-color);
        margin-top: 20px;
        margin-bottom: 10px;
    }
    
    p {
        color: var(--primary-text-color);
        font-family: var(--secondary-font);
        font-size: 1rem;
        text-wrap: wrap;
        word-wrap: break-word;
    }

    ul {
        width: 100%;
        display: flex;
        flex-direction: column;
        flex-wrap: wrap;
        
        gap: 15px;
        margin-bottom: 20px;
    }

    li {
        width: 100%;
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
    }

    .title-btn-box {
        display: flex;
        width: 100%;
        justify-content: flex-start;
        align-items: flex-start;
        gap: 25px;
    }

    .meal-title {
        font-family: var(--primary-font);
        font-size: 18px;
        font-weight: bold;
        color: var(--accent-text-color);
        word-break: break-word;
    }

    .meal-macro {
        font-family: var(--secondary-font);
        font-size: 12px;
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

    .delete-meal {
        width: 20%;
        margin-top: 5px;
    }

    .check, .caution, .x-mark {
        font-family: var(--primary-font);
        font-size: 20px;
        margin-left: 5px;
    }

    .stars {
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

    svg {
        width: 10px;
        cursor: pointer;
    }

    button {
        border: none;
        background-color: transparent;
        display: flex;
        align-items: center;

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

</style>