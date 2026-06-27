<script>
    let { entry } = $props();
</script>

<article class="card">
    <h3>{entry.trainingDayType}</h3>
    <p>{entry.date}</p>
    <p>{entry.calories}</p>
    <p>{entry.protein}</p>
    <p>{entry.carbs}</p>
    <!-- <h3>
        Weight Training Day
    </h3>
    <p>6/62/2026</p>
    <p>2500 / 2600</p>
    <p>🟢 In Range</p>
    ⭐⭐⭐ -->
</article>

<style>
    .card {
        background-color: var(--secondary-bg);
        border: 1px solid var(--border-color);
        border-radius: 8px;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        padding: 20px;
        margin: 10px;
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