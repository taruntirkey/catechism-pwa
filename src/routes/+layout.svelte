<script module lang="ts">
	let serviceWorkerRegistrationAttempted = false;
</script>

<script lang="ts">
	import './layout.css';
	import { onMount } from 'svelte';
	import { asset } from '$app/paths';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	onMount(() => {
		if (
			!navigator.onLine ||
			serviceWorkerRegistrationAttempted ||
			!('serviceWorker' in navigator)
		)
			return;

		serviceWorkerRegistrationAttempted = true;
			navigator.serviceWorker
				.register(asset('service-worker.js' as 'manifest.webmanifest'))
				.then((registration) => console.log('SW registered:', registration.scope))
				.catch(() => {});
	});
</script>

<svelte:head>
	<link rel="icon" href="./favicon.svg" />
	<link rel="manifest" href={asset('manifest.webmanifest')} />
	<meta name="theme-color" content="#1e293b" />
</svelte:head>

<div class="overflow-x-hidden">
	{@render children()}
</div>
