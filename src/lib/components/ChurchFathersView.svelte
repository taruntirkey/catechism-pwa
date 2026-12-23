<script lang="ts">
	import { onMount } from 'svelte';
	import { fathersStore } from '../stores/fathers.svelte';
	import type { PatristicEra } from '../types/fathers';

	let { onOpenCccParagraph }: { onOpenCccParagraph: (id: number) => void } = $props();

	const eras: (PatristicEra | null)[] = [null, 'Apostolic', 'Ante-Nicene', 'Nicene & Post-Nicene'];
	const eraLabel = (era: PatristicEra | null) => era ?? 'All Eras';

	onMount(() => {
		void fathersStore.ensureLoaded();
	});
</script>

<section class="mx-auto max-w-5xl px-4 py-6 sm:px-6">
	<label class="sr-only" for="fathers-search">Search Church Fathers</label>
	<input
		id="fathers-search"
		value={fathersStore.searchQuery}
		oninput={(event) => fathersStore.setSearchQuery(event.currentTarget.value)}
		type="search"
		placeholder="Search Church Fathers, works, or text..."
		class="w-full rounded-xl border border-stone-300 bg-white px-4 py-3 shadow-sm outline-none focus:border-purple-700 focus:ring-2 focus:ring-purple-700/20 dark:border-slate-600 dark:bg-slate-900"
	/>

	<div class="mt-4 flex gap-2 overflow-x-auto pb-1" aria-label="Era filters">
		{#each eras as era}
			<button
				type="button"
				class={`shrink-0 rounded-full border px-3 py-2 text-sm ${
					fathersStore.selectedEra === era
						? 'border-purple-700 bg-purple-700 text-white'
						: 'border-purple-300 text-purple-800 dark:text-purple-300'
				}`}
				onclick={() => fathersStore.setSelectedEra(era)}
				aria-pressed={fathersStore.selectedEra === era}
			>{eraLabel(era)}</button>
		{/each}
	</div>

	<div class="mt-3 flex gap-2 overflow-x-auto pb-2" aria-label="Father filters">
		<button
			type="button"
			class={`shrink-0 rounded-full border px-3 py-2 text-sm ${
				fathersStore.selectedFather === null
					? 'border-amber-700 bg-amber-700 text-white'
					: 'border-amber-300 text-amber-800 dark:text-amber-300'
			}`}
			onclick={() => fathersStore.setSelectedFather(null)}
			aria-pressed={fathersStore.selectedFather === null}
		>All Fathers</button>
		{#each fathersStore.availableFathers as father}
			<button
				type="button"
				class={`shrink-0 rounded-full border px-3 py-2 text-sm ${
					fathersStore.selectedFather === father
						? 'border-amber-700 bg-amber-700 text-white'
						: 'border-amber-300 text-amber-800 dark:text-amber-300'
				}`}
				onclick={() => fathersStore.setSelectedFather(fathersStore.selectedFather === father ? null : father)}
				aria-pressed={fathersStore.selectedFather === father}
			>{father}</button>
		{/each}
	</div>

	{#if fathersStore.isLoading}
		<p class="py-16 text-center text-stone-500">Loading the Church Fathers…</p>
	{:else if fathersStore.error}
		<p class="rounded-lg border border-red-300 bg-red-50 p-4 text-red-800" role="alert">{fathersStore.error}</p>
	{:else}
		<div class="mt-2 space-y-4">
			{#each fathersStore.filteredEntries as entry (entry.id)}
				<article class="rounded-r-xl border-l-4 border-l-purple-700 border-y border-r border-stone-200 bg-white p-5 shadow-sm dark:border-y-slate-700 dark:border-r-slate-700 dark:bg-slate-900">
					<div class="flex flex-wrap items-start justify-between gap-3">
						<div>
							<h2 class="sacred-text text-xl font-semibold">{entry.father}</h2>
							<p class="mt-1 text-xs uppercase tracking-wide text-stone-500 dark:text-stone-400">{entry.work} • {entry.reference}</p>
						</div>
						<span class="rounded-full bg-purple-100 px-2.5 py-1 text-xs font-semibold text-purple-800 dark:bg-purple-950 dark:text-purple-300">{entry.era}</span>
					</div>
					<p class="sacred-text mt-4 whitespace-pre-line leading-relaxed text-stone-800 dark:text-stone-100">{entry.text}</p>
					{#if entry.citedInCcc.length}
						<div class="mt-4 flex flex-wrap gap-2">
							{#each entry.citedInCcc as cccId}
								<button
									type="button"
									class="rounded-full border border-amber-500 px-2.5 py-1 text-xs font-semibold text-amber-800 hover:bg-amber-50 dark:text-amber-300 dark:hover:bg-amber-950"
									onclick={() => onOpenCccParagraph(cccId)}
								>CCC {cccId}</button>
							{/each}
						</div>
					{/if}
				</article>
			{/each}
			{#if !fathersStore.filteredEntries.length}
				<p class="py-16 text-center text-stone-500">No Church Fathers entries match the active filters.</p>
			{/if}
		</div>
	{/if}
</section>
