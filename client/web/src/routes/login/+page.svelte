<script>
	import { goto } from '$app/navigation';
	import { login } from '$lib/api';
	import { onMount } from 'svelte';
	import { checkToken } from '$lib/api';

	let email = '';
	let password = '';
	let error = '';

	const handleLogin = async () => {
		error = '';
		// Replace with your actual login logic
		if (!email || !password) {
			error = 'Please enter both email and password.';
			return;
		}

		const result = await login(email, password);
		console.log('Login result:', result);

		if (!result) {
			error = 'Login failed. Please check your credentials.';
			return;
		}
		goto('/'); // Redirect to the upload page
	};

	onMount(async () => {
		const result = await checkToken();
		if (result) {
			goto('/');
		}
	});
</script>

<div class="login-container">
	<h1>Login</h1>
	{#if error}
		<div class="error">{error}</div>
	{/if}
	<form on:submit|preventDefault={handleLogin}>
		<label for="email">Email</label>
		<input id="email" type="email" bind:value={email} placeholder="Enter your email" required />

		<label for="password">Password</label>
		<input
			id="password"
			type="password"
			bind:value={password}
			placeholder="Enter your password"
			required
		/>

		<button type="submit">Login</button>
	</form>
</div>

<style>
	.login-container {
		max-width: 350px;
		margin: 80px auto;
		padding: 2rem;
		border-radius: 8px;
		background: #fff;
		box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
	}
	.login-container h1 {
		margin-bottom: 1.5rem;
		font-size: 1.7rem;
		text-align: center;
	}
	.login-container label {
		display: block;
		margin-bottom: 0.5rem;
		font-weight: 500;
	}
	.login-container input {
		width: 100%;
		padding: 0.6rem;
		margin-bottom: 1.2rem;
		border: 1px solid #ccc;
		border-radius: 4px;
	}
	.login-container button {
		width: 100%;
		padding: 0.7rem;
		background: #2563eb;
		color: #fff;
		border: none;
		border-radius: 4px;
		font-weight: 600;
		cursor: pointer;
		transition: background 0.2s;
	}
	.login-container button:hover {
		background: #1d4ed8;
	}
	.error {
		color: #dc2626;
		margin-bottom: 1rem;
		text-align: center;
	}
</style>
