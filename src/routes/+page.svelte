<script lang="ts">
	import '../app.css';

	let dark = $state(
		typeof document !== 'undefined' && document.documentElement.classList.contains('dark')
	);

	function toggleTheme() {
		dark = !dark;
		document.documentElement.classList.toggle('dark', dark);
		localStorage.setItem('theme', dark ? 'dark' : 'light');
	}

	const pillars = [
		{ number: 1, title: 'What we believe', name: 'Royal/Marian Blue' },
		{ number: 2, title: 'How we worship', name: 'Liturgical Crimson' },
		{ number: 3, title: 'How we live', name: 'Liturgical Emerald' },
		{ number: 4, title: 'How we pray', name: 'Sacred Gold/Amber' }
	];
</script>

<svelte:head>
	<title>Catechism PWA</title>
</svelte:head>

<main class="app-background min-h-screen px-6 py-12">
	<div class="mx-auto max-w-4xl">
		<div class="mb-10 flex items-center justify-between gap-4">
			<div>
				<p class="text-sm font-medium opacity-70">Setup sanity check</p>
				<h1 class="sacred-text mt-1 text-3xl font-semibold">Catechism PWA</h1>
			</div>
			<button
				type="button"
				class="rounded-lg border border-stone-300 bg-white px-4 py-2 font-medium text-stone-900 shadow-sm dark:border-slate-600 dark:bg-slate-800 dark:text-stone-100"
				onclick={toggleTheme}
				aria-label="Toggle color theme"
			>
				{dark ? 'Light' : 'Dark'} theme
			</button>
		</div>

		<section class="grid gap-4 sm:grid-cols-2" aria-label="Catechism pillars">
			{#each pillars as pillar}
				<article
					class={`pillar-card pillar-${pillar.number} rounded-xl border border-stone-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900`}
				>
					<div class="mb-3 flex items-center gap-3">
						<span class="pillar-swatch h-4 w-4 rounded-full" aria-hidden="true"></span>
						<span class="text-sm font-semibold opacity-70">Pillar {pillar.number}</span>
					</div>
					<h2 class="sacred-text text-xl font-semibold">{pillar.title}</h2>
					<p class="mt-2 text-sm opacity-70">{pillar.name}</p>
				</article>
			{/each}
		</section>
	</div>
</main>
