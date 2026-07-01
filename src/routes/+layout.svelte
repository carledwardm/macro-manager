<script lang="ts">
	import favicon from '$lib/assets/favicon.png';
	import '../global.scss';
	import { onAuthStateChanged } from 'firebase/auth';
	import { auth, user, isAuthenticated } from '../firebase';
	import { onMount } from 'svelte';

	let { children } = $props();

	onMount(() => {
		const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
			if (firebaseUser) {
				user.set(firebaseUser);
				isAuthenticated.set(true);
			} else {
				user.set(null);
				isAuthenticated.set(false);
			}
		}); return unsubscribe;
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<link rel="preconnect" href="https://fonts.googleapis.com">
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="">
	<link href="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=Oswald:wght@200..700&display=swap" rel="stylesheet">
</svelte:head>

{@render children()}
