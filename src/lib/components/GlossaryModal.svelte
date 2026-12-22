<script lang="ts">
	import X from 'lucide-svelte/icons/x';
	import { ABBREVIATION_GROUPS, type AbbreviationGroupName } from '../constants/abbreviations';

	let { open, onClose }: { open: boolean; onClose: () => void } = $props();
	let filter = $state('');
	const groups = Object.entries(ABBREVIATION_GROUPS) as [AbbreviationGroupName, (typeof ABBREVIATION_GROUPS)[AbbreviationGroupName]][];

	const matches = (text: string) =>
		text.toLocaleLowerCase().includes(filter.trim().toLocaleLowerCase());

	$effect(() => {
		if (!open) return;
		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = 'hidden';
		const onKeydown = (event: KeyboardEvent) => {
			if (event.key === 'Escape') onClose();
		};
		window.addEventListener('keydown', onKeydown);
		return () => {
			window.removeEventListener('keydown', onKeydown);
			document.body.style.overflow = previousOverflow;
		};
	});
</script>

{#if open}
	<div class="fixed inset-0 z-[100] flex items-center justify-center p-4">
		<button type="button" class="fixed inset-0 z-0 bg-black/50 backdrop-blur-xs" onclick={onClose} aria-label="Close glossary"></button>
		<div
			class="relative z-10 flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-stone-200 bg-[#faf8f5] shadow-2xl dark:border-slate-700 dark:bg-[#121417]"
			role="dialog"
			aria-modal="true"
			aria-labelledby="glossary-title"
			tabindex="-1"
		>
			<header class="flex items-center justify-between border-b border-stone-200 px-5 py-4 dark:border-slate-700">
				<h2 id="glossary-title" class="sacred-text text-xl font-semibold">Abbreviations & Citation Glossary</h2>
				<button type="button" class="rounded p-2 hover:bg-stone-200 dark:hover:bg-slate-800" onclick={onClose} aria-label="Close glossary"><X class="h-5 w-5" /></button>
			</header>
			<div class="flex flex-1 flex-col overflow-hidden p-5">
				<label class="sr-only" for="glossary-filter">Filter abbreviations</label>
				<input id="glossary-filter" bind:value={filter} type="search" placeholder="Filter abbreviations, e.g. Lk, LG, cf..." class="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 outline-none focus:border-amber-700 dark:border-slate-600 dark:bg-slate-900" />
				<div class="mt-5 flex-1 overflow-y-auto overscroll-contain pr-1">
					{#each groups as [groupName, entries]}
						{#if entries.filter((entry) => matches(entry.code) || matches(entry.name) || matches(entry.meaning)).length}
							<section class="mb-6">
								<h3 class="mb-3 text-xs font-bold uppercase tracking-widest text-amber-800 dark:text-amber-300">{groupName}</h3>
								<div class="grid gap-x-6 gap-y-3 sm:grid-cols-2">
									{#each entries.filter((entry) => matches(entry.code) || matches(entry.name) || matches(entry.meaning)) as entry}
										<div class="flex items-start gap-3">
											<code class="shrink-0 rounded bg-stone-200 px-2 py-1 text-sm font-bold dark:bg-slate-800">{entry.code}</code>
											<p class="text-sm"><strong>{entry.name}</strong><br /><span class="text-stone-500 dark:text-stone-400">{entry.meaning}</span></p>
										</div>
									{/each}
								</div>
							</section>
						{/if}
					{/each}
				</div>
			</div>
		</div>
	</div>
{/if}
