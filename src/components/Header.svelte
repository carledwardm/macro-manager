<script>
    import logo from '../lib/assets/logo.png'
    import SignIn from './SignIn.svelte';

</script>

<header>
    <div class="header-container">
        <img src={logo} alt="Logo of arm curling apple" />
   </div>
   <SignIn />
</header>

<style>

    header {
        background-color: var(--secondary-bg);
        padding: 5px 25px;
        width: 100%;
        height: 80px;
        display: flex;
        align-items: center;
        justify-content: center;
        position: fixed;
        top: 0;
    }

    .header-container {
        width: 100%;
        max-width: 1400px;
        display: flex;
        justify-content: flex-start;
        align-items: center;
    }

    img {
        width: 125px;
    }
    
</style>