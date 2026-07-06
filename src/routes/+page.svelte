<script lang="ts">
    import Header from '../components/Header.svelte';
    import Card from '../components/Card.svelte';
    import MacroForm from "../components/MacroForm.svelte";
    import LoadMore from "../components/LoadMore.svelte";
    import foodImage from "../lib/assets/food.png";
    import { entries } from '../firebase'

    let mode = $state<'view' | 'delete' | 'edit' | 'add' | null>(null);
    let activeEntryId = $state<String | null>(null)
    let cardDisplayCount = $state<number>(9);

    function changeMode(newMode: 'view' | 'delete' | 'edit', id? :string) {
        mode = newMode;
        activeEntryId = id ?? null;
    }

    function loadMore() {
        cardDisplayCount += 3;
    }
</script>

<Header />
<main>
    <section class="intro-section">
        <div class="text-container">
            <h1>Welcome to <span>Macro-Manager</span></h1>
            <p>Track and manage your <span>calories, macros</span> and <span>workouts</span> with ease.</p>
        </div>
        <div class='image-container'>
            <img src={foodImage} alt="Healthy Food">
        </div>
    </section>
    <section class='form-section'>
        <h2>Create new entry</h2>
        <MacroForm />
    </section>
    <section class='card-display'>
        <h2>Logged entries</h2>
        <div class='card-container'>
            {#each $entries.slice(0, cardDisplayCount) as entry (entry.docId)}
                <Card {entry} {changeMode} {mode} {activeEntryId}/>
            {/each}
        </div>
        {#if $entries.length > cardDisplayCount}
            <LoadMore {loadMore}/>
        {/if}
    </section>
</main>

<style>
    main {
        background-color: var(--primary-bg);
        /* background: linear-gradient(to right,rgb(20, 20, 20) 0%, var(--primary-bg) 50%, rgb(20, 20, 20) 100%); */
        min-height: calc(100vh - 70px);
        margin-top: 70px;
        display: flex;
        justify-content: center;
        align-items: center;
        flex-direction: column;
        padding: 120px 25px;
    }

    section {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-direction: column;
        width: 100%;
        max-width: 1000px;
        min-height: 200px;
        margin: 50px 0;
    }

    .intro-section {
        display: flex;

        @media screen and (min-width: 700px) {
            flex-direction: row;
        }
    }

    h1 {
        color: var(--primary-text-color);
        font-family: var(--primary-font);
        font-size: 2.5rem;
        margin-bottom: 10px;
        text-align: left;
        text-shadow: 3px 3px 5px var(--text-shadow);
    }

    .text-container {
        display: flex;
        flex: 1;
        flex-direction: column;
        align-items: flex-start;
        max-width: 1000px;
    }


    span {
        color: var(--accent-text-color);
    }

    p {
        color: var(--primary-text-color);
        font-family: var(--primary-font);
        font-size: 1.25rem;
    }

    .image-container {
        width: 350px;
        flex-shrink: 0;

    }

    img {
        width: 100%;
        height: auto;
        animation: fadeInUp 0.2s ease-in-out;
    }

    /* Temporary styling */
    h2 {
        color: white;
        font-family: var(--primary-font);
        margin-bottom: 25px;
        text-align: left;
        width: 100%;
        max-width: 1000px;
        text-shadow: 3px 3px 5px var(--text-shadow);
        margin-bottom: 50px;
    }

    .card-display {
        width: 100%;
        max-width: 1000px;
    }
    .card-container {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 320px));
        gap: 20px;
        width: 100%;
        max-width: 1000px;
        justify-content: center;
        align-items: center;
    }
</style>
