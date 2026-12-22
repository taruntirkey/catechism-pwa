<script lang="ts">
	import X from 'lucide-svelte/icons/x';
	import ChevronRight from 'lucide-svelte/icons/chevron-right';
	import { catechismStore } from '../stores/catechism.svelte';
	import { buildTableOfContents } from '../utils/toc';

	let { open, onClose }: { open: boolean; onClose: () => void } = $props();
	let tab = $state<'toc' | 'liturgical'>('toc');
	let expanded = $state<Record<string, boolean>>({});
	const toc = $derived(buildTableOfContents(catechismStore.paragraphs));

	const seasons = ['Advent', 'Christmas', 'Lent', 'Easter', 'Ordinary Time', 'Solemnities'] as const;

	const entriesFor = (season: (typeof seasons)[number]) =>
		catechismStore.liturgicalEntries.filter((entry) => entry.season === season);

	function selectToc(part: number, section?: string, chapter?: string) {
		catechismStore.setActiveSectionFilter({ part: part as 1 | 2 | 3 | 4, section, chapter });
		catechismStore.setSelectedPillar(part as 1 | 2 | 3 | 4);
		catechismStore.setSelectedLiturgicalId(null);
		onClose();
	}

	function selectLiturgical(id: string) {
		catechismStore.setSelectedLiturgicalId(id);
		catechismStore.setActiveSectionFilter(null);
		onClose();
	}

	function toggle(key: string) {
		expanded[key] = !expanded[key];
	}
</script>

{#if open}
	<button type="button" class="fixed inset-0 z-50 bg-black/35" onclick={onClose} aria-label="Close browse drawer"></button>
	<aside class="fixed inset-y-0 left-0 z-[60] w-[min(92vw,28rem)] overflow-y-auto bg-[#faf8f5] shadow-2xl dark:bg-[#121417]" aria-label="Browse drawer">
		<div class="sticky top-0 z-10 flex items-center justify-between border-b border-stone-200 bg-[#faf8f5]/95 px-4 py-3 backdrop-blur dark:border-slate-700 dark:bg-[#121417]/95">
			<h2 class="sacred-text text-lg font-semibold">Browse Catechism</h2>
			<button type="button" class="rounded p-2 hover:bg-stone-200 dark:hover:bg-slate-800" onclick={onClose} aria-label="Close"><X class="h-5 w-5" /></button>
		</div>
		<div class="grid grid-cols-2 border-b border-stone-200 dark:border-slate-700" role="tablist">
			<button type="button" role="tab" aria-selected={tab === 'toc'} class={`border-b-2 py-3 text-sm font-medium ${tab === 'toc' ? 'border-b-amber-700' : 'border-b-transparent'}`} onclick={() => (tab = 'toc')}>Table of Contents</button>
			<button type="button" role="tab" aria-selected={tab === 'liturgical'} class={`border-b-2 py-3 text-sm font-medium ${tab === 'liturgical' ? 'border-b-amber-700' : 'border-b-transparent'}`} onclick={() => (tab = 'liturgical')}>Liturgical Days</button>
		</div>
		<div class="p-3">
			{#if tab === 'toc'}
				{#each toc as part}
					<div class="mb-2 border-l-4 {part.id === 1 ? 'border-blue-700' : part.id === 2 ? 'border-rose-700' : part.id === 3 ? 'border-emerald-700' : 'border-amber-700'}">
						<button type="button" class="flex w-full items-center gap-2 px-3 py-2 text-left font-semibold" onclick={() => toggle(`p${part.id}`)}>
							<ChevronRight class={`h-4 w-4 transition ${expanded[`p${part.id}`] ? 'rotate-90' : ''}`} />{part.title}
						</button>
						{#if expanded[`p${part.id}`]}
							{#each part.sections as section}
								<button type="button" class="block w-full px-5 py-1.5 text-left text-sm font-medium hover:bg-stone-100 dark:hover:bg-slate-800" onclick={() => selectToc(part.id, section.title)}>
									{section.title}
								</button>
								{#each section.chapters as chapter}
									<button type="button" class="block w-full py-1 pr-3 pl-8 text-left text-sm text-stone-600 hover:bg-stone-100 dark:text-stone-300 dark:hover:bg-slate-800" onclick={() => selectToc(part.id, section.title, chapter.title)}>
										{chapter.title}
									</button>
								{/each}
							{/each}
						{/if}
					</div>
				{/each}
			{:else}
				{#each seasons as season}
					{#if entriesFor(season).length}
						<h3 class="mt-4 mb-2 px-2 text-xs font-bold uppercase tracking-widest text-stone-500">{season}</h3>
						{#each entriesFor(season) as entry}
							<button type="button" class="mb-2 w-full rounded-lg border border-stone-200 p-3 text-left hover:border-amber-700 dark:border-slate-700" onclick={() => selectLiturgical(entry.id)}>
								<span class="block font-semibold">{entry.dayTitle}</span>
								<span class="text-sm text-stone-500">{entry.themeTitle}</span>
							</button>
						{/each}
					{/if}
				{/each}
			{/if}
		</div>
	</aside>
{/if}
