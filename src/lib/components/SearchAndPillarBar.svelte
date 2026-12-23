<script lang="ts">
  import X from "lucide-svelte/icons/x";
  import { catechismStore } from "../stores/catechism.svelte";
  import type { PillarId } from "../types/catechism";

  let { onClearActive }: { onClearActive: () => void } = $props();

  let innerWidth = $state(1024);
  const searchPlaceholder = $derived(
    innerWidth < 640
      ? "Search CCC #, phrase, or Scripture..."
      : 'Search by paragraph (143, 100-105), "phrase", keyword, or Scripture...',
  );

  const pillars: {
    id: PillarId;
    label: string;
    active: string;
    inactive: string;
  }[] = [
    {
      id: 1,
      label: "1. What we believe",
      active: "bg-blue-700 text-white border-blue-700",
      inactive: "border-blue-300 text-blue-800 dark:text-blue-300",
    },
    {
      id: 2,
      label: "2. How we worship",
      active: "bg-rose-700 text-white border-rose-700",
      inactive: "border-rose-300 text-rose-800 dark:text-rose-300",
    },
    {
      id: 3,
      label: "3. How we live",
      active: "bg-emerald-700 text-white border-emerald-700",
      inactive: "border-emerald-300 text-emerald-800 dark:text-emerald-300",
    },
    {
      id: 4,
      label: "4. How we pray",
      active: "bg-amber-700 text-white border-amber-700",
      inactive: "border-amber-300 text-amber-800 dark:text-amber-300",
    },
  ];

  const activeLiturgicalTitle = $derived(
    catechismStore.liturgicalEntries.find(
      (entry) => entry.id === catechismStore.selectedLiturgicalId,
    ),
  );
  const activeTocTitle = $derived(
    catechismStore.activeSectionFilter?.chapter ??
      catechismStore.activeSectionFilter?.section ??
      null,
  );
</script>

<svelte:window bind:innerWidth />

<section
  class="border-b border-stone-200 bg-[#faf8f5]/95 px-4 py-5 backdrop-blur dark:border-slate-700 dark:bg-[#121417]/95 sm:px-6"
>
  <div class="mx-auto max-w-5xl">
    <label class="sr-only" for="catechism-search">Search the Catechism</label>
    <div class="relative">
      <input
        id="catechism-search"
        value={catechismStore.searchQuery}
        oninput={(event) =>
          catechismStore.setSearchQuery(event.currentTarget.value)}
        type="text"
        placeholder={searchPlaceholder}
        class={`w-full rounded-xl border border-stone-300 bg-white px-4 py-3 ${catechismStore.searchQuery ? "pr-12" : "pr-4"} text-base shadow-sm outline-none focus:border-amber-700 focus:ring-2 focus:ring-amber-700/20 dark:border-slate-600 dark:bg-slate-900`}
      />
      {#if catechismStore.searchQuery}
        <button
          type="button"
          class="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 hover:bg-stone-100 dark:hover:bg-slate-800"
          onclick={() => catechismStore.setSearchQuery("")}
          aria-label="Clear search"
        >
          <X class="h-5 w-5" />
        </button>
      {/if}
    </div>
    <div
      class="mt-2 flex flex-wrap gap-2 text-xs text-stone-500 dark:text-stone-400"
    >
      <span class="rounded-full bg-stone-100 px-2 py-1 dark:bg-slate-800">
        143
      </span>
      <span class="rounded-full bg-stone-100 px-2 py-1 dark:bg-slate-800">
        100-105
      </span>
      <span class="rounded-full bg-stone-100 px-2 py-1 dark:bg-slate-800">
        "real presence"
      </span>
      <span class="rounded-full bg-stone-100 px-2 py-1 dark:bg-slate-800">
        Scripture references
      </span>
    </div>

    <div
      class="mt-4 flex gap-2 overflow-x-auto pb-1"
      aria-label="Pillar filters"
    >
      <button
        type="button"
        class={`shrink-0 rounded-full border border-stone-400 px-3 py-2 text-sm ${catechismStore.selectedPillar === null ? "!bg-stone-800 !text-white" : ""}`}
        onclick={() => catechismStore.setSelectedPillar(null)}
      >
        All Pillars
      </button>
      {#each pillars as pillar}
        <button
          type="button"
          class={`shrink-0 rounded-full border px-3 py-2 text-sm ${catechismStore.selectedPillar === pillar.id ? pillar.active : pillar.inactive}`}
          onclick={() =>
            catechismStore.setSelectedPillar(
              catechismStore.selectedPillar === pillar.id ? null : pillar.id,
            )}
          aria-pressed={catechismStore.selectedPillar === pillar.id}
        >
          {pillar.label}
        </button>
      {/each}
    </div>

    {#if activeLiturgicalTitle || activeTocTitle}
      <div
        class="mt-4 flex items-center justify-between gap-3 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm dark:border-amber-800 dark:bg-amber-950/40"
      >
        <span>
          <strong>Active filter:</strong>
          {activeLiturgicalTitle
            ? `${activeLiturgicalTitle.dayTitle} — ${activeLiturgicalTitle.themeTitle}`
            : activeTocTitle}
        </span>
        <button
          type="button"
          class="shrink-0 underline underline-offset-2"
          onclick={onClearActive}
        >
          Clear Filter
        </button>
      </div>
    {/if}
  </div>
</section>
