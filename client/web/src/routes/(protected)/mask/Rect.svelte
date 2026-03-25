<script lang="ts">
	export let width: number;
	export let height: number;
	export let x: number;
	export let y: number;

	export let onRemove: () => void;
</script>

<button
	class="rect"
	style="
	width: {width}px;
	height: {height}px;
	top: {y}px;
	left: {x}px;
  "
	aria-label="Rectangle"
	on:click|stopPropagation={onRemove}
></button>

<style>
	.rect {
		position: absolute;
		background-color: black;
		display: block;
	}

	.rect:hover {
		border-color: red;
		border-width: 2px;
	}
</style>
