<script lang="ts">
	import '../app.css';
	import { onMount, untrack } from 'svelte';
	import ArrowUp from 'lucide-svelte/icons/arrow-up';
	import Header from '../lib/components/Header.svelte';
	import SearchAndPillarBar from '../lib/components/SearchAndPillarBar.svelte';
	import BrowseDrawer from '../lib/components/BrowseDrawer.svelte';
	import ParagraphCard from '../lib/components/ParagraphCard.svelte';
	import GlossaryModal from '../lib/components/GlossaryModal.svelte';
	import ChurchFathersView from '../lib/components/ChurchFathersView.svelte';
	import { catechismStore } from '../lib/stores/catechism.svelte';

	let drawerOpen = $state(false);
	let glossaryOpen = $state(false);
	let pageSize = $state(50);
	let scrolled = $state(false);
	let activeTab = $state<'catechism' | 'fathers'>('catechism');

	const liturgicalBanner = $derived(
		catechismStore.liturgicalEntries.find((entry) => entry.id === catechismStore.selectedLiturgicalId)
	);
	const feed = $derived(
		catechismStore.bookmarksOnly
			? catechismStore.filteredParagraphs.filter((paragraph) => catechismStore.bookmarks.includes(paragraph.id))
			: catechismStore.filteredParagraphs
	);
	const visibleParagraphs = $derived(feed.slice(0, pageSize));

	onMount(() => {
		void catechismStore.init();
		const onScroll = () => (scrolled = window.scrollY > 600);
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	});

	$effect(() => {
		catechismStore.searchQuery;
		catechismStore.selectedPillar;
		catechismStore.activeSectionFilter;
		catechismStore.selectedLiturgicalId;
		catechismStore.bookmarksOnly;
		const highlightedId = untrack(() => catechismStore.highlightedParagraphId);
		pageSize = 50;
		queueMicrotask(() => {
			requestAnimationFrame(() => {
				const target = highlightedId ? document.getElementById(`ccc-${highlightedId}`) : null;
				if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
				else window.scrollTo({ top: 0, behavior: 'smooth' });
			});
		});
	});

	function clearActiveFilters() {
		catechismStore.setSelectedLiturgicalId(null);
		catechismStore.setActiveSectionFilter(null);
		catechismStore.setSelectedPillar(null);
	}

	function backToTop() {
		window.scrollTo({ top: 0, behavior: 'smooth' });
	}
</script>

<svelte:head>
	<title>Catechism of the Catholic Church</title>
</svelte:head>

<div class="app-background min-h-screen">
	<Header
		onBrowse={() => (drawerOpen = true)}
		onBookmarks={() => catechismStore.setBookmarksOnly(!catechismStore.bookmarksOnly)}
		onOpenGlossary={() => (glossaryOpen = true)}
	/>
	<nav class="border-b border-stone-200 bg-[#faf8f5] px-4 dark:border-slate-700 dark:bg-[#121417]" aria-label="Reader view">
		<div class="mx-auto flex max-w-5xl gap-6">
			<button
				type="button"
				class={`border-b-2 px-1 py-3 text-sm font-medium ${activeTab === 'catechism' ? 'border-amber-700 text-amber-800 dark:text-amber-300' : 'border-transparent text-stone-500'}`}
				onclick={() => (activeTab = 'catechism')}
				aria-current={activeTab === 'catechism' ? 'page' : undefined}
			>Catechism</button>
			<button
				type="button"
				class={`border-b-2 px-1 py-3 text-sm font-medium ${activeTab === 'fathers' ? 'border-purple-700 text-purple-800 dark:text-purple-300' : 'border-transparent text-stone-500'}`}
				onclick={() => (activeTab = 'fathers')}
				aria-current={activeTab === 'fathers' ? 'page' : undefined}
			>Church Fathers</button>
		</div>
	</nav>
	{#if activeTab === 'catechism'}
		<SearchAndPillarBar onClearActive={clearActiveFilters} />
		<BrowseDrawer open={drawerOpen} onClose={() => (drawerOpen = false)} />
		<GlossaryModal open={glossaryOpen} onClose={() => (glossaryOpen = false)} />
	{/if}

	{#if activeTab === 'fathers'}
		<ChurchFathersView onOpenCccParagraph={(id) => {
			activeTab = 'catechism';
			catechismStore.jumpToParagraph(id);
		}} />
	{:else}
	<main class="mx-auto max-w-5xl px-4 py-6 sm:px-6">
		{#if liturgicalBanner}
			<section class="mb-5 rounded-xl border border-amber-300 bg-amber-50 p-5 text-center dark:border-amber-800 dark:bg-amber-950/40">
				<p class="text-xs font-bold uppercase tracking-widest text-amber-800 dark:text-amber-300">{liturgicalBanner.season}</p>
				<h2 class="sacred-text mt-1 text-2xl font-semibold">{liturgicalBanner.dayTitle}</h2>
				<p class="mt-1 text-sm opacity-75">{liturgicalBanner.themeTitle}</p>
			</section>
		{/if}

		{#if catechismStore.bookmarksOnly}
			<div class="mb-4 rounded-lg border border-amber-300 px-4 py-2 text-sm">Showing saved bookmarks</div>
		{/if}

		{#if catechismStore.isLoading}
			<p class="py-16 text-center text-stone-500">Loading the Catechism…</p>
		{:else if catechismStore.error}
			<p class="rounded-lg border border-red-300 bg-red-50 p-4 text-red-800" role="alert">{catechismStore.error}</p>
		{:else}
			<p class="mb-4 text-sm text-stone-500 dark:text-stone-400">
				Showing {Math.min(pageSize, feed.length)} of {feed.length.toLocaleString()} paragraphs
			</p>
			<div class="space-y-4">
				{#each visibleParagraphs as paragraph (paragraph.id)}
					<ParagraphCard {paragraph} />
				{/each}
			</div>
			{#if pageSize < feed.length}
				<div class="py-8 text-center">
					<button type="button" class="rounded-lg border border-amber-700 px-5 py-2.5 font-medium text-amber-800 hover:bg-amber-50 dark:text-amber-300 dark:hover:bg-amber-950" onclick={() => (pageSize += 50)}>Show more paragraphs</button>
				</div>
			{/if}
			{#if !feed.length}
				<p class="py-16 text-center text-stone-500">No paragraphs match the active filters.</p>
			{/if}
		{/if}
	</main>
	{/if}

	{#if scrolled}
		<button type="button" class="fixed bottom-5 right-5 z-30 rounded-full bg-stone-800 p-3 text-white shadow-lg hover:bg-stone-700 dark:bg-stone-100 dark:text-stone-900" onclick={backToTop} aria-label="Back to top">
			<ArrowUp class="h-5 w-5" />
		</button>
	{/if}
</div>
