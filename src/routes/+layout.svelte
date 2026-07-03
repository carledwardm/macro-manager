<script lang="ts">
	import favicon from '$lib/assets/favicon.png';
	import '../global.scss';
	import { onAuthStateChanged } from 'firebase/auth';
	import { auth, user, isAuthenticated, db, entries, meals } from '../firebase';
	import { onMount } from 'svelte';
	import { collection, collectionGroup, getDocs, query, where } from 'firebase/firestore';
	import type { entryData, mealData } from '$lib/types';

	let { children } = $props();

	const getEntries = async (userId: string): Promise<entryData[]> => {
    	const entryQuery = query(collection(db, "macroEntries"), where("authorId", "==", userId));
    	const entriesSnapshot = await getDocs(entryQuery );
    	const entries = entriesSnapshot.docs.map((doc) => ({ ...doc.data(), docId: doc.id } as entryData));
		const entriesData =  entries.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    	return entriesData;
	};

	const getMeals = async (userId: string): Promise<mealData[]> => {
		const mealsQuery = query(
			collectionGroup(db, "meals"),
			where("authorId", "==", userId)
		);
		const mealsSnapshot = await getDocs(mealsQuery);
		const mealsData = mealsSnapshot.docs.map((doc) => ({
			...doc.data(),
			mealId: doc.id, 
		}));
		return mealsData as mealData[]; 
	}

	onMount(() => {
		const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
			if (firebaseUser) {
				user.set(firebaseUser);
				isAuthenticated.set(true);
				const entriesData = await getEntries(firebaseUser.uid);
				const mealsData = await getMeals(firebaseUser.uid);
				entries.set(entriesData);
				meals.set(mealsData);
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
