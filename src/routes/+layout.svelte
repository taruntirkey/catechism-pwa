<script module lang="ts">
  let serviceWorkerRegistrationAttempted = false;
</script>

<script lang="ts">
  import "./layout.css";
  import { onMount } from "svelte";
  import { asset } from "$app/paths";
  import type { LayoutProps } from "./$types";

  let { children }: LayoutProps = $props();
  let updateAvailable = $state(false);

  onMount(() => {
    if (!navigator.onLine || !("serviceWorker" in navigator)) return;

    navigator.serviceWorker.ready.then((registration) => {
      registration.addEventListener("updatefound", () => {
        const newWorker = registration.installing;
        if (!newWorker) return;

        newWorker.addEventListener("statechange", () => {
          if (
            newWorker.state === "installed" &&
            navigator.serviceWorker.controller
          ) {
            updateAvailable = true;
          }
        });
      });
    });
  });
</script>

<svelte:head>
  <link rel="icon" href="./favicon.svg" />
  <link rel="manifest" href={asset("manifest.webmanifest")} />
  <meta name="theme-color" content="#1e293b" />
</svelte:head>

<div class="overflow-x-hidden">
  {@render children()}
</div>

{#if updateAvailable}
  <button
    type="button"
    class="fixed bottom-4 left-1/2 z-50 -translate-x-1/2 rounded-full px-4 py-2 text-sm font-medium shadow-lg bg-slate-900 text-white dark:bg-amber-500 dark:text-slate-950"
    onclick={() => window.location.reload()}
  >
    Update available — Tap to refresh
  </button>
{/if}
