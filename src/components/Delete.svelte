<script lang="ts">
	import { enhance } from "$app/forms";
    import { entries } from "../firebase";

    let { entry, changeMode, mode } = $props();

    const handleDelete = () => {
        return async ({result}: {result: any}) => {
            if (result.type === 'success') {
                changeMode(null);
                const updatedEntries = $entries.filter((e) => e.docId !== result.data.docId);
                entries.set(updatedEntries);

            }
        }
    };

</script>

<div class='confirm-delete {mode === 'delete' ? 'show' : ''}'>
    <button class='x-button' onclick={() => changeMode(null)}>X</button>
    <p><span class="entry-title">{entry.trainingDayType}</span> - {entry.date}</p>
    <p>Are you sure you want to delete this entry?</p>
    <form method="POST" action="?/delete" use:enhance={handleDelete} class="delete-form">
        <input type="hidden" name="docId" value={entry.docId} />
        <button class='delete-btn'type="submit">Delete Entry</button>
    </form>
</div>

<style lang="scss">
    .confirm-delete {
        display: none;
        width: 100%;
        max-width: 350px;
        min-height: 250px;
        justify-content: space-between;
        align-items: flex-start;
        flex-direction: column;
        gap: 15px;
        background-color: var(--secondary-bg);
        border: 1px solid var(--border-color);
        border-radius: 2px;
        padding: 30px;
        box-shadow: 6px 6px 10px var(--shadow);
        animation: fadeInUp 0.2s ease-in-out;
    }

    .delete-form {
        display: flex;
        align-items: center;
    }

    .delete-btn {
        color: var(--x-mark);
        background-color: transparent;
        border-radius: 5px;
        font-family: var(--primary-font);
        font-weight: 500;
        font-size: 0.75rem;
        padding: 3px 5px;
        border: 2px solid var(--x-mark);
        cursor: pointer;
        z-index: 100;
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

    h3 {
        color: var(--accent-text-color);
        font-family: var(--primary-font);
        font-size: 1.25rem;
    }
    
    p {
        color: var(--primary-text-color);
        font-family: var(--secondary-font);
        font-size: 1rem;
    }

    .entry-title {
        font-size: 1.25rem;
    }

    span {
        color: var(--accent-text-color);
        font-weight: bold;
        font-family: var(--primary-font);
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

    .show {
        display: flex;
    }
</style>