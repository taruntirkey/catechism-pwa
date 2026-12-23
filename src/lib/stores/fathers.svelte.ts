import { asset } from '$app/paths';
import type { PatristicEntry, PatristicEra } from '../types/fathers';

let entries = $state<PatristicEntry[]>([]);
let searchQuery = $state('');
let selectedEra = $state<PatristicEra | null>(null);
let selectedFather = $state<string | null>(null);
let isLoading = $state(false);
let error = $state<string | null>(null);
let hasLoaded = $state(false);

export async function ensureLoaded() {
	if (hasLoaded || isLoading) return;
	isLoading = true;
	error = null;
	try {
		const response = await fetch(asset('data/fathers.json'));
		if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
		entries = (await response.json()) as PatristicEntry[];
		hasLoaded = true;
	} catch (caught) {
		error = caught instanceof Error ? caught.message : 'Unable to load Church Fathers data.';
	} finally {
		isLoading = false;
	}
}

let availableFathers = $derived(
	[...new Set(entries
		.filter((entry) => !selectedEra || entry.era === selectedEra)
		.map((entry) => entry.father))]
		.sort((a, b) => a.localeCompare(b))
);

let filteredEntries = $derived.by(() => {
	const needle = searchQuery.trim().toLocaleLowerCase();
	return entries.filter((entry) =>
		(!selectedEra || entry.era === selectedEra) &&
		(!selectedFather || entry.father === selectedFather) &&
		(!needle ||
			entry.father.toLocaleLowerCase().includes(needle) ||
			entry.work.toLocaleLowerCase().includes(needle) ||
			entry.text.toLocaleLowerCase().includes(needle) ||
			entry.citedInCcc.join(' ').includes(needle))
	);
});

export function setSearchQuery(query: string) {
	searchQuery = query;
}

export function setSelectedEra(era: PatristicEra | null) {
	selectedEra = era;
	if (selectedFather && !entries.some((entry) => entry.era === era && entry.father === selectedFather)) {
		selectedFather = null;
	}
}

export function setSelectedFather(father: string | null) {
	selectedFather = father;
}

export const fathersStore = {
	get entries() { return entries; },
	get searchQuery() { return searchQuery; },
	get selectedEra() { return selectedEra; },
	get selectedFather() { return selectedFather; },
	get isLoading() { return isLoading; },
	get error() { return error; },
	get availableFathers() { return availableFathers; },
	get filteredEntries() { return filteredEntries; },
	ensureLoaded,
	setSearchQuery,
	setSelectedEra,
	setSelectedFather
};
