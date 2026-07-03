<script lang="ts">
    import Header from '../components/Header.svelte';
    import Card from '../components/Card.svelte';
    import MacroForm from "../components/MacroForm.svelte";
    import LoadMore from "../components/LoadMore.svelte";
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
        <h1>Welcome to <span>Macro-Manager</span></h1>
        <p>Track and manage your <span>calories, macros</span> and <span>workouts</span> with ease.</p>
    </section>
    <section class='form-section'>
        <h2>Create new entry</h2>
        <MacroForm />
    </section>
    <section>
        <h2>Logged entries</h2>
        <div class='card-display'>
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
        min-height: calc(100vh - 70px);
        margin-top: 70px;
        display: flex;
        justify-content: center;
        align-items: center;
        flex-direction: column;
        padding: 120px 25px;
    }

    h1 {
        color: var(--primary-text-color);
        font-family: var(--primary-font);
        font-size: 3rem;
        margin-bottom: 10px;
    }

    h2 {
        width: 100%;
        text-align: center;
    }

    span {
        color: var(--accent-text-color);
    }

    p {
        color: var(--primary-text-color);
        font-family: var(--primary-font);
        font-size: 1.5rem;
    }

    /* Temporary styling */
    h2 {
        color: white;
        font-family: var(--primary-font);
        margin-bottom: 25px;
    }

    section {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-direction: column;
        width: 100%;
        max-width: 1200px;
        margin: 50px 0;
    }

    .card-display {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 350px));
        gap: 15px;
        width: 100%;
        padding: 25px;
        justify-content: center;
        align-items: center;
    }
</style>
