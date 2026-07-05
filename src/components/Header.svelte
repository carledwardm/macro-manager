<script>
    import logo from '../lib/assets/logo.png'
    import SignIn from './SignIn.svelte';

</script>

<header>
    <div class="header-container">
    <a href="/" aria-label="home">
        <img src={logo} alt="Logo of arm curling apple" />
    </a>
        
        <SignIn />
   </div>
</header>

<style lang='scss'>

    header {
        background-color: var(--secondary-bg);
        padding: 5px 25px;
        width: 100%;
        min-height: 80px;
        display: flex;
        align-items: center;
        justify-content: center;
        position: fixed;
        top: 0;
        z-index: 1000;
    }

    .header-container {
        width: 100%;
        max-width: 1400px;
        display: flex;
        justify-content: space-between;
        align-items: center;

        @media (max-width: 600px) {
            flex-direction: column;
            padding: 10px 0;
            gap: 15px;
        }
    }

    img {
        width: 125px;
    }
    
</style>