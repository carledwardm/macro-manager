<script lang="ts">
    let { loadMore } = $props();
</script>

<button class="load-more-button" onclick={() => loadMore()}>
    Load More
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512">
        <!--!Font Awesome Free v7.3.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.-->
        <path d="M201.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 338.7 54.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"/>
    </svg>
</button>

<style lang="scss">

    .load-more-button {
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--btn-foreground);
        font-family: var(--primary-font);
        font-size: 0.75rem;
        font-weight: bold;
        background-color: var(--accent-text-color);
        border: 2px solid var(--accent-text-color);
        border-radius: 5px;
        gap: 10px;
        padding: 5px;
        transition: all 0.2s ease-in-out; 
        animation: fadeInUp 0.2s ease-in-out;
    
        svg path {
            fill: var(--primary-bg);
            transition: all 0.2s ease-in-out;
        }

        &:hover {
            background-color: transparent;
            color: var(--primary-text-color);
            border-color: var(--primary-bg);

            svg path {
                fill: var(--primary-text-color);
            }
        }

        &:active {
            background-color: var(--primary-text-color);
            color: var(--primary-bg);
            border-color: var(--primary-text-color);
        
            svg path {
            fill: var(--primary-bg);
            }
        }
    }

    svg {
        width: 12px;
    }

    .small { 
        padding: 8px 12px; 
        font-size: 0.75rem; 
    }
    .med { 
        padding: 12px 15px; 
        font-size: 0.75rem; 
    }
    .large { 
        padding: 15px 20px; 
        font-size: 0.75rem; 
        }
</style>