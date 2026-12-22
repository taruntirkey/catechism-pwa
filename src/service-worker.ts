/// <reference no-default-lib="true"/>
/// <reference lib="esnext" />
/// <reference lib="webworker" />

import { immutable, assets } from '$app/manifest';
import { version } from '$app/env';

const worker = self as unknown as ServiceWorkerGlobalScope;
const CACHE = `ccc-cache-${version}`;
const ASSETS = [
	...immutable.map((asset) => asset.path),
	...assets.map((asset) => asset.path),
].filter((url) => !url.endsWith('404.html'));
const rootUrl = new URL('./', worker.location.href);
const indexUrl = new URL('index.html', worker.location.href);

worker.addEventListener('install', (event) => {
	event.waitUntil(
		(async () => {
			const cache = await worker.caches.open(CACHE);
			const validAssets = [...new Set(ASSETS)].filter((url) => !url.endsWith('404.html'));
			await cache.addAll(validAssets);

			const shellResponse = await fetch(rootUrl.href);
			if (shellResponse.ok) {
				const shellBlob = await shellResponse.blob();
				for (const shellPath of [rootUrl.pathname, indexUrl.pathname]) {
					await cache.put(
						shellPath,
						new Response(shellBlob, {
							status: 200,
							headers: shellResponse.headers
						})
					);
				}
			}
			await worker.skipWaiting();
		})()
	);
});

worker.addEventListener('activate', (event) => {
	event.waitUntil(
		(async () => {
			for (const key of await worker.caches.keys()) {
				if (key !== CACHE) await worker.caches.delete(key);
			}
			await worker.clients.claim();
		})()
	);
});

worker.addEventListener('fetch', (event) => {
	const request = event.request;
	const url = new URL(request.url);
	if (request.method !== 'GET' || url.origin !== worker.location.origin) return;

	event.respondWith(
		(async () => {
			const cache = await worker.caches.open(CACHE);

			if (request.mode === 'navigate') {
				try {
					const response = await fetch(request);
					if (response.ok) return response;
				} catch {
					// Navigation fallback is intentionally handled below.
				}

				return (
					(await worker.caches.match(rootUrl.pathname)) ??
					(await worker.caches.match(indexUrl.pathname)) ??
					new Response('<!doctype html><title>Offline</title>', {
						status: 200,
						headers: { 'Content-Type': 'text/html' }
					})
				);
			}

			const cached = await worker.caches.match(url.pathname);
			if (cached) return cached;
			try {
				const response = await fetch(request);
				if (response.ok) {
					await cache.put(url.pathname, response.clone());
					return response;
				}
			} catch {
				// Offline asset fallback below.
			}
			return new Response('', { status: 503, statusText: 'Offline' });
		})()
	);
});
