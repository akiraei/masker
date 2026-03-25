<script lang="ts">
	import Canvas from './Canvas.svelte';
	import html2canvas from 'html2canvas';
	import { askOcrToGoogleVisionApi } from '$lib/api';
	import { ocrResult } from '$lib/stores/main';
	import { goto } from '$app/navigation';
	import Loading from '$lib/components/Loading.svelte';

	let scale = 1;
	let canvasEl: HTMLDivElement;
	let loading = false;

	const zoomIn = () => {
		if (scale < 2) {
			scale += 0.1;
		}
	};

	const zoomOut = () => {
		if (scale > 0.1) {
			scale -= 0.1;
		}
	};

	const convert = async () => {
		const answer = confirm('Convert the masked image to text?');

		if (!answer) return;

		loading = true;

		if (!canvasEl) return;

		const captured = await html2canvas(canvasEl);
		const dataUrl = captured.toDataURL('image/png');

		const base64 = dataUrl.split(',')[1];

		try {
			const response = await askOcrToGoogleVisionApi(base64);

			if (response) {
				const result = response.responses[0];
				if (result && result.textAnnotations && result.textAnnotations.length > 0) {
					const fullText = result.textAnnotations[0].description;
					ocrResult.set(fullText);
					goto('/edit');
				}
			} else {
				console.error('No response from OCR API');
			}
		} catch (error) {
			console.error('Error during OCR request:', error);
		}

		loading = false;
	};
</script>

{#if loading}
	<Loading />
{/if}

<div class="controls">
	<div>
		<button
			on:click={() => {
				goto('/upload');
			}}
			>back
		</button>
	</div>
	<div>
		<h1>2/4 Mask</h1>
	</div>
	<div>
		<button on:click={zoomOut}>-</button>
		<button
			on:click={() => {
				scale = 1;
			}}
			class="scale">scale: {(scale * 100).toFixed(0)}%</button
		>
		<button on:click={zoomIn}>+</button>
	</div>

	<div>
		<button on:click={convert}>Convert</button>
	</div>
</div>
<div class="big-container">
	<div class="canvas-container" style="width: {scale * 1200}px;" bind:this={canvasEl}>
		<Canvas {scale} />
	</div>
</div>

<style>
	.controls {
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

	.controls h1 {
		font-size: 1.5rem;
		font-weight: 600;
		color: white;
	}

	.big-container {
		display: flex;
		justify-content: center;
		background-color: grey;
		margin-top: 80px;
	}

	.canvas-container {
		position: relative;
		background-color: #f0f0f0;
		border: 1px solid #ccc;
	}

	button {
		padding: 0.5rem 1rem;
		background-color: white;
		border: none;
		border-radius: 4px;
		cursor: pointer;
		font-weight: bold;
	}

	button:hover {
		background-color: #f0f0f0;
	}

	.scale {
		margin: 10px;
		font-size: 1.2rem;
		background-color: white;
		color: black;
	}

	.scale:hover {
		background-color: #e5e7eb;
	}
</style>
