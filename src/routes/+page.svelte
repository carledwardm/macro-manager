<script>
    import Header from '../components/Header.svelte';
</script>
    <Header />
<main>
    <section class="intro-section">
        <h1>Welcome to <span>Macro-Manager</span></h1>
        <p>Track and manage your <span>calories, macros</span> and <span>workouts</span> with ease.</p>
    </section>
    <section class='form-section'>
        <h2>Forms will go here</h2>
    </section>
    <section class='card-display'>
        <h2>Card will display here</h2>
    </section>
</main>

<style>
    main {
        background-color: var(--primary-bg);
        width: 100%;
        min-height: 100vh;
        display: flex;
        justify-content: center;
        align-items: center;
        flex-direction: column;
    }

    h1 {
        color: var(--primary-text-color);
        font-family: var(--primary-font);
        font-size: 3rem;
        margin-bottom: 10px;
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
    }

    section {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-direction: column;
        width: 100%;
        max-width: 1400px;
        margin: 25px 0;
    }
</style>
