<script lang="ts">
	import { ocrResult, result } from '$lib/stores/main';
	import { askToOpenAI } from '$lib/api';
	import Loading from '$lib/components/Loading.svelte';
	import { goto } from '$app/navigation';

	let resume: string = $ocrResult;
	let preference: string = '';
	let loading: boolean = false;

	const askToLLM = async () => {
		const answer = confirm(
			'Would you like to generate a summary based on your resume and preferences?'
		);
		if (!answer) return;

		loading = true;

		if (resume.length < 1) {
			alert('이력서를 입력해주세요');
			return;
		}

		if (preference.length < 1) {
			alert('선호사항을 입력해주세요');
			return;
		}

		const response = await askToOpenAI({ resume, preference });

		if (response) {
			result.set(response);
			goto('/result');
		} else {
			alert('에러가 발생했습니다.');
		}

		loading = false;
	};
</script>

{#if loading}
	<Loading />
{/if}

<div class="edit-head">
	<button on:click={() => goto('/mask')}>Back</button>
	<h1>3/4 Edit</h1>
	<button on:click={askToLLM}>Get Summary</button>
</div>
<div class="edit-contatiner">
	<div class="edit-box">
		<h2>Resume</h2>
		<textarea class="resume" bind:value={resume}> </textarea>
	</div>
	<div class="edit-box">
		<h2>JD or Preference</h2>
		<textarea class="preference" bind:value={preference}></textarea>
	</div>
</div>

<style>
	textarea {
		display: block;
		width: 100%;
		height: 100%;
		padding: 1rem;
		font-size: 16px;
		overflow-y: scroll;
		border-color: rgb(48, 48, 48);
		border-width: 1px;
	}

	.edit-box {
		width: 100%;
		height: 100%;
		padding: 1rem;
	}

	.edit-box h2 {
		font-size: 1.5rem;
		margin-bottom: 1rem;
		background-color: #2563eb;
		color: white;
		padding: 1rem;
	}

	.edit-contatiner {
		display: flex;
		justify-content: space-between;
		align-items: center;
		width: 100%;
		height: 100vh;
		background-color: white;
		margin-top: 80px;
	}

	.edit-head {
		position: fixed;
		top: 0px;
		height: 80px;
		width: 100%;
		padding: 1rem;
		background-color: #2563eb;
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.edit-head h1 {
		color: white;
		font-size: 1.5rem;
		font-weight: 600;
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
