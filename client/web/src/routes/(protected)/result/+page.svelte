<script lang="ts">
	import { result } from '$lib/stores/main';
	import { onMount } from 'svelte';
	import { marked } from 'marked';
	import { goto } from '$app/navigation';

	$: html = marked(txt);

	let txt = '';

	onMount(() => {
		txt = ($result as any).choices[0].message.content;
	});
</script>

<div class="result-head">
	<button on:click={() => goto('/edit')}>back</button>
	<h1>4/4 Summary</h1>
	<button on:click={() => goto('/upload')}>New</button>
</div>

<div class="result-container">
	<div class="markdown">
		{@html html}
	</div>
</div>

<style>
	.result-head {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 1rem;
		position: fixed;
		width: 100%;
		height: 80px;
		z-index: 2000;
		background-color: #2563eb;
		top: 0px;
	}

	.result-container {
		display: flex;
		flex-direction: column;
		width: 100%;
		height: 100%;
		padding: 2rem;
		font-size: 1rem;
		line-height: 2rem;
		overflow-y: scroll;
		margin-top: 80px;
	}

	h1 {
		font-size: 2rem;
		color: white;
	}

	button {
		padding: 0.5rem 1rem;
		background-color: white;
		height: 100%;
		font-weight: bold;
		border: none;
		border-radius: 4px;
		cursor: pointer;
	}

	button:hover {
		background-color: #f0f0f0;
	}
</style>
