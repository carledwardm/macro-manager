<script>
    let entry = $props();
</script>

<article>
    <h3>{entry.trainingDayType}</h3>
    <p>{new Date(entry.date).toLocaleDateString('en-US')}</p>
    <p>Calories: {entry.calories} / {entry.calorieLimit}</p>
    <p>Protein: {entry.protein}g / {entry.proteinLimit}g</p>
    <p>Carbs: {entry.carbs}g / {entry.carbsLimit}g</p>
    <p>Fat: {entry.fat}g / {entry.fatLimit}g</p>
</article>