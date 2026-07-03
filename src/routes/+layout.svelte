<script lang="ts">
	import favicon from '$lib/assets/favicon.png';
	import '../global.scss';
	import { onAuthStateChanged } from 'firebase/auth';
	import { auth, user, isAuthenticated, db, entries } from '../firebase';
	import { onMount } from 'svelte';
	import { collection, getDocs, query, where } from 'firebase/firestore';
	import type { entryData } from '$lib/types';

	let { children } = $props();

	const getEntries = async (userId: string): Promise<entryData[]> => {
    	const entryQuery = query(collection(db, "macroEntries"), where("authorId", "==", userId));
    	const entriesSnapshot = await getDocs(entryQuery );
    	const entries: entryData[] = [];
    	entriesSnapshot.forEach((doc) => {
        entries.push({ ...doc.data(), docId: doc.id } as entryData);
    });
    	return entries.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
	};

	onMount(() => {
		const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
			if (firebaseUser) {
				user.set(firebaseUser);
				isAuthenticated.set(true);
				const data = await getEntries(firebaseUser.uid);
				entries.set(data);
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
