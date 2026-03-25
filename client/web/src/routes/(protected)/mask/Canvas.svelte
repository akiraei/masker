<script lang="ts">
	import Rect from './Rect.svelte';
	import { imgUrl } from '$lib/stores/main';
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';

	export let scale = 1;

	type RectData = {
		id?: number;
		x: number;
		y: number;
		width: number;
		height: number;
	};

	let rects: RectData[] = [];
	let tempRect: RectData | null = null;
	let drawing = false;

	let nextId = 1;

	let startX = 0;
	let startY = 0;
	let currentX = 0;
	let currentY = 0;

	function removeRect(id: number) {
		rects = rects.filter((r) => r.id !== id);
	}

	function handleMouseDown(event: MouseEvent) {
		const container = event.currentTarget as HTMLDivElement;
		const rect = container.getBoundingClientRect();

		startX = event.clientX - rect.left;
		startY = event.clientY - rect.top;
		currentX = startX;
		currentY = startY;
		drawing = true;
		tempRect = { x: startX, y: startY, width: 0, height: 0 };
	}

	function handleMouseMove(event: MouseEvent) {
		if (!drawing) return;

		const container = event.currentTarget as HTMLDivElement;
		const rect = container.getBoundingClientRect();

		currentX = event.clientX - rect.left;
		currentY = event.clientY - rect.top;

		const x = Math.min(startX, currentX);
		const y = Math.min(startY, currentY);
		const width = Math.abs(startX - currentX);
		const height = Math.abs(startY - currentY);

		tempRect = { x, y, width, height };
	}

	function handleMouseUp() {
		if (drawing && tempRect && tempRect.width > 5 && tempRect.height > 5) {
			rects = [
				...rects,
				{
					x: tempRect.x / scale,
					y: tempRect.y / scale,
					width: tempRect.width / scale,
					height: tempRect.height / scale,
					id: nextId++
				}
			];
		}
		drawing = false;
		tempRect = null;
	}

	onMount(() => {
		if (!$imgUrl) {
			alert('Please upload a PDF first.');
			goto('/upload');
		}
	});
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div
	class="canvas"
	on:mousedown={handleMouseDown}
	on:mousemove={handleMouseMove}
	on:mouseup={handleMouseUp}
>
	<img src={$imgUrl} alt="pdf-img" />

	{#each rects as rect (rect.id)}
		<Rect
			x={rect.x * scale}
			y={rect.y * scale}
			width={rect.width * scale}
			height={rect.height * scale}
			onRemove={() => removeRect(rect.id!)}
		/>
	{/each}

	{#if tempRect}
		<Rect {...tempRect} onRemove={() => {}} />
	{/if}
</div>

<style>
	.canvas {
		position: relative;
		display: inline-block;
		user-select: none;
	}
	img {
		display: block;
		pointer-events: none;
	}
</style>
