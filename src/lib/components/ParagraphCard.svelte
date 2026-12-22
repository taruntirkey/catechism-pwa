<script lang="ts">
	import Bookmark from 'lucide-svelte/icons/bookmark';
	import Copy from 'lucide-svelte/icons/copy';
	import Check from 'lucide-svelte/icons/check';
	import type { CatechismParagraph } from '../types/catechism';
	import { catechismStore } from '../stores/catechism.svelte';
	import { highlightMatches } from '../utils/search';
	import { expandAbbreviation } from '../constants/abbreviations';

	let { paragraph }: { paragraph: CatechismParagraph } = $props();
	let copied = $state(false);

	const accent = $derived(
		paragraph.part === 1 ? 'border-l-blue-700' :
		paragraph.part === 2 ? 'border-l-rose-700' :
		paragraph.part === 3 ? 'border-l-emerald-700' : 'border-l-amber-700'
	);
	const badge = $derived(
		paragraph.part === 1 ? 'bg-blue-700' :
		paragraph.part === 2 ? 'bg-rose-700' :
		paragraph.part === 3 ? 'bg-emerald-700' : 'bg-amber-700'
	);
	const fontClass = $derived({ sm: 'text-sm', base: 'text-base', lg: 'text-lg', xl: 'text-xl' }[catechismStore.fontSize]);

	function scriptureCode(reference: string) {
		const match = /^(?:([1-3])\s*)?([A-Za-z]+)\b/.exec(reference.trim());
		return match ? `${match[1] ? `${match[1]} ` : ''}${match[2]}` : '';
	}

	function scriptureTitle(reference: string) {
		const code = scriptureCode(reference);
		const expansion = expandAbbreviation(code);
		return expansion ? `${expansion} — ${reference}` : reference;
	}

	async function copyCitation() {
		await navigator.clipboard.writeText(`CCC ${paragraph.id}: ${paragraph.text}`);
		copied = true;
		setTimeout(() => (copied = false), 1600);
	}
</script>

<article
	id={`ccc-${paragraph.id}`}
	tabindex="-1"
	class={`border-l-4 ${accent} rounded-r-xl border-y border-r border-stone-200 bg-white p-5 shadow-sm dark:border-y-slate-700 dark:border-r-slate-700 dark:bg-slate-900 ${
		catechismStore.highlightedParagraphId === paragraph.id
			? 'ring-2 ring-amber-500 ring-offset-2 ring-offset-[#faf8f5] dark:ring-offset-[#121417]'
			: ''
	}`}
>
	<div class="mb-3 flex items-start justify-between gap-3">
		<span class={`${badge} rounded-full px-2.5 py-1 text-xs font-bold text-white`}>CCC {paragraph.id}</span>
		<div class="flex items-center gap-1">
			<button type="button" class="rounded p-2 hover:bg-stone-100 dark:hover:bg-slate-800" onclick={() => catechismStore.toggleBookmark(paragraph.id)} aria-label={catechismStore.bookmarks.includes(paragraph.id) ? 'Remove bookmark' : 'Bookmark paragraph'} aria-pressed={catechismStore.bookmarks.includes(paragraph.id)}>
				<Bookmark class={`h-4 w-4 ${catechismStore.bookmarks.includes(paragraph.id) ? 'fill-amber-600 text-amber-600' : ''}`} />
			</button>
			<button type="button" class="flex items-center gap-1 rounded p-2 text-xs hover:bg-stone-100 dark:hover:bg-slate-800" onclick={copyCitation}>
				{#if copied}<Check class="h-4 w-4" />{:else}<Copy class="h-4 w-4" />{/if}
				<span>{copied ? 'Copied' : 'Copy citation'}</span>
			</button>
		</div>
	</div>
	<p class="mb-3 text-xs uppercase tracking-wide text-stone-500 dark:text-stone-400">{paragraph.section}{paragraph.chapter ? ` • ${paragraph.chapter}` : ''}</p>
	<p class={`sacred-text leading-relaxed ${fontClass}`}>{@html highlightMatches(paragraph.text, catechismStore.searchQuery)}</p>
	{#if paragraph.crossRefs.length}
		<div class="mt-4 flex flex-wrap gap-2">
			{#each paragraph.crossRefs as refId}
				<button
					type="button"
					class="rounded-full border border-stone-300 px-2 py-1 text-xs hover:border-amber-700 dark:border-slate-600"
					onclick={(event) => {
						event.stopPropagation();
						catechismStore.jumpToParagraph(refId);
					}}
					title={`Confer (compare with) Catechism paragraph ${refId}`}
				>cf. {refId}</button>
			{/each}
		</div>
	{/if}
	{#if paragraph.scriptureRefs.length}
		<div class="mt-2 flex flex-wrap gap-2">
			{#each paragraph.scriptureRefs as reference}
				<span
					class="rounded bg-stone-100 px-2 py-1 text-xs text-stone-600 dark:bg-slate-800 dark:text-stone-300"
					title={scriptureTitle(reference)}
				>{reference}</span>
			{/each}
		</div>
	{/if}
</article>
