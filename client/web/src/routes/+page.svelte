<script lang="ts">
	import { goto } from '$app/navigation';
</script>

<div class="welcome-container">
	<div class="welcome-header">
		<h1>Welcome to the Resume Summarizer</h1>
		<p>Click the button below to start uploading your PDF resume.</p>
	</div>

	<button on:click={() => goto('/upload')}>START</button>
</div>

<style>
	.welcome-container {
		width: 100%;
		height: 100vh;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
	}

	.welcome-header {
		text-align: center;
		margin-bottom: 1rem;
	}

	button {
		padding: 1rem 2rem;
		background-color: #2563eb;
		color: white;
		border: none;
		border-radius: 2rem;
		cursor: pointer;
		font-size: 5rem;
	}

	button:hover {
		background-color: #1e40af;
	}
</style>
