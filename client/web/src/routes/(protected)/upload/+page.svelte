<script lang="ts">
	import { goto } from '$app/navigation';
	import { pdf2img } from '$lib/api';
	import { imgUrl } from '$lib/stores/main';

	let pdfFile: File | null = null;

	const handleFileInput = (event: Event) => {
		const target = event.target as HTMLInputElement;
		if (target.files && target.files.length > 0) {
			pdfFile = target.files[0];
		}
	};

	const handleFileUpload = async () => {
		if (pdfFile) {
			const result = await pdf2img(pdfFile);
			imgUrl.set(URL.createObjectURL(result));
			goto('/mask');
		}
	};
</script>

<div class="edit-head">
	<h1>1/4 Upload PDF</h1>
</div>
<div class="upload-container">
	<form on:submit|preventDefault={handleFileUpload}>
		<label for="pdf-upload">Upload PDF:</label>
		<input id="pdf-upload" type="file" accept="application/pdf" on:change={handleFileInput} />
		<button type="submit">Upload</button>
	</form>
</div>

<style>
	.edit-head {
		display: flex;
		justify-content: center;
		align-items: center;
		padding: 1rem;
		position: fixed;
		width: 100%;
		height: 80px;
		z-index: 2000;
		background-color: #2563eb;
		top: 0px;
	}

	.edit-head h1 {
		color: #fff;
		font-size: 1.5rem;
		font-weight: 600;
	}

	.upload-container {
		display: flex;
		justify-content: center;
		align-items: center;
		height: 80vh;
	}

	form {
		background: #fff;
		padding: 2.5rem 3rem;
		border-radius: 12px;
		box-shadow: 0 4px 24px rgba(0, 0, 0, 0.08);
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
		min-width: 350px;
	}

	label {
		font-size: 1.1rem;
		font-weight: 600;
		margin-bottom: 0.5rem;
		color: #222;
	}

	input {
		padding: 0.5rem 0;
		font-size: 1rem;
		background: #f3f4f6;
		border: 2px dashed #2563eb;
		border-radius: 6px;
		color: #222;
	}

	button[type='submit'] {
		margin-top: 1rem;
		padding: 0.75rem 0;
		background: #2563eb;
		color: #fff;
		border: none;
		border-radius: 6px;
		font-size: 1.1rem;
		font-weight: 600;
		cursor: pointer;
		transition: background 0.2s;
	}

	button[type='submit']:hover {
		background: #1e40af;
	}
</style>
