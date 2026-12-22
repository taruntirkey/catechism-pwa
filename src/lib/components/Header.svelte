<script lang="ts">
	import Cross from 'lucide-svelte/icons/cross';
	import Menu from 'lucide-svelte/icons/menu';
	import Bookmark from 'lucide-svelte/icons/bookmark';
	import Sun from 'lucide-svelte/icons/sun';
	import Moon from 'lucide-svelte/icons/moon';
	import BookA from 'lucide-svelte/icons/book-a';
	import Download from 'lucide-svelte/icons/download';
	import { onMount } from 'svelte';
	import { catechismStore } from '../stores/catechism.svelte';

	let { onBrowse, onBookmarks, onOpenGlossary }:
		{ onBrowse: () => void; onBookmarks: () => void; onOpenGlossary: () => void } = $props();

	let dark = $state(false);
	let deferredPrompt = $state<any>(null);
	let isInstalled = $state(false);
	const sizes = ['sm', 'base', 'lg', 'xl'] as const;

	onMount(() => {
		isInstalled =
			window.matchMedia('(display-mode: standalone)').matches ||
			(navigator as any).standalone === true;

		const handleBeforeInstallPrompt = (event: Event) => {
			event.preventDefault();
			deferredPrompt = event;
		};
		const handleAppInstalled = () => {
			deferredPrompt = null;
			isInstalled = true;
		};

		window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
		window.addEventListener('appinstalled', handleAppInstalled);
		return () => {
			window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
			window.removeEventListener('appinstalled', handleAppInstalled);
		};
	});

	async function installApp() {
		if (!deferredPrompt) return;
		await deferredPrompt.prompt();
		const choice = await deferredPrompt.userChoice;
		if (choice?.outcome === 'accepted') deferredPrompt = null;
	}

	$effect(() => {
		dark = document.documentElement.classList.contains('dark');
	});

	function toggleTheme() {
		dark = !dark;
		document.documentElement.classList.toggle('dark', dark);
		localStorage.setItem('theme', dark ? 'dark' : 'light');
	}
</script>

<header class="sticky top-0 z-40 border-b border-stone-200/70 bg-[#faf8f5]/85 backdrop-blur-md dark:border-slate-700/70 dark:bg-[#121417]/85">
	<div class="mx-auto flex min-h-16 max-w-7xl items-center gap-2 px-4 sm:gap-3 sm:px-6">
		<Cross class="h-5 w-5 shrink-0 text-amber-700 dark:text-amber-300" aria-hidden="true" />
		<h1 class="sacred-text shrink-0 whitespace-nowrap text-base font-semibold sm:text-lg">
			<span class="sm:hidden">Catechism</span>
			<span class="hidden sm:inline">Catechism of the Catholic Church</span>
		</h1>
		<div class="ml-auto flex items-center gap-1 sm:gap-2">
			<button type="button" class="min-h-9 min-w-9 rounded-md p-1.5 sm:p-2 hover:bg-stone-200/70 dark:hover:bg-slate-700" onclick={onBrowse} aria-label="Open browse drawer">
				<Menu class="h-5 w-5" />
			</button>
			<button type="button" class="relative min-h-9 min-w-9 rounded-md p-1.5 sm:p-2 hover:bg-stone-200/70 dark:hover:bg-slate-700" onclick={onBookmarks} aria-label="Toggle bookmarks">
				<Bookmark class="h-5 w-5" />
				{#if catechismStore.bookmarks.length}
					<span class="absolute -right-1 -top-1 min-w-4 rounded-full bg-amber-700 px-1 text-[10px] leading-4 text-white">{catechismStore.bookmarks.length}</span>
				{/if}
			</button>
			<div class="hidden items-center gap-0.5 sm:flex" aria-label="Font size">
				{#each sizes as size}
					<button type="button" class={`rounded px-1.5 py-1 text-xs hover:bg-stone-200/70 dark:hover:bg-slate-700 ${catechismStore.fontSize === size ? 'font-bold' : ''}`} onclick={() => catechismStore.setFontSize(size)} aria-pressed={catechismStore.fontSize === size}>{size}</button>
				{/each}
			</div>
			<button type="button" class="flex min-h-9 min-w-9 items-center justify-center gap-1 rounded-md p-1.5 text-xs sm:px-2 sm:p-2 hover:bg-stone-200/70 dark:hover:bg-slate-700" onclick={onOpenGlossary} aria-label="Open abbreviations glossary">
				<BookA class="h-5 w-5" />
				<span class="hidden md:inline">Abbreviations</span>
			</button>
			{#if !isInstalled && deferredPrompt}
				<button
					type="button"
					class="flex min-h-9 items-center justify-center gap-1 rounded-md border border-amber-700/50 px-2 text-xs font-medium text-amber-800 hover:bg-amber-50 dark:text-amber-300 dark:hover:bg-amber-950"
					onclick={installApp}
					title="Install Catechism App for offline access"
					aria-label="Install Catechism App"
				>
					<Download class="h-5 w-5" />
					<span class="hidden sm:inline">Install</span>
				</button>
			{/if}
			<button type="button" class="min-h-9 min-w-9 rounded-md p-1.5 sm:p-2 hover:bg-stone-200/70 dark:hover:bg-slate-700" onclick={toggleTheme} aria-label="Toggle light and dark theme">
				{#if dark}<Sun class="h-5 w-5" />{:else}<Moon class="h-5 w-5" />{/if}
			</button>
		</div>
	</div>
</header>
