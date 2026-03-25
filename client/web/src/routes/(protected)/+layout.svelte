<script lang="ts">
	import { onMount } from 'svelte';
	import { checkToken } from '$lib/api';
	import { goto } from '$app/navigation';

	onMount(async () => {
		const result = await checkToken();
		if (!result) {
			goto('/login');
		}
	});
</script>

<slot></slot>
