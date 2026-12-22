import { asset } from '$app/paths';
import MiniSearch from 'minisearch';
import type { CatechismParagraph, LiturgicalEntry, PillarId } from '../types/catechism';
import { createCatechismIndex, searchCatechism } from '../utils/search';

let paragraphs = $state<CatechismParagraph[]>([]);
let liturgicalEntries = $state<LiturgicalEntry[]>([]);
let searchQuery = $state('');
let selectedPillar = $state<PillarId | null>(null);
let selectedLiturgicalId = $state<string | null>(null);
let activeSectionFilter = $state<{ part?: PillarId; section?: string; chapter?: string } | null>(null);
let bookmarks = $state<number[]>([]);
let fontSize = $state<'sm' | 'base' | 'lg' | 'xl'>('base');
let isLoading = $state(false);
let error = $state<string | null>(null);
let index = $state.raw<MiniSearch<CatechismParagraph> | null>(null);
let highlightedParagraphId = $state<number | null>(null);
let bookmarksOnly = $state(false);
let highlightTimer: ReturnType<typeof setTimeout> | null = null;

function loadLocalPreferences() {
	if (typeof localStorage === 'undefined') return;
	try {
		const savedBookmarks = JSON.parse(localStorage.getItem('ccc_bookmarks_v1') ?? '[]');
		bookmarks = Array.isArray(savedBookmarks)
			? savedBookmarks.filter((id): id is number => typeof id === 'number')
			: [];
	} catch {
		bookmarks = [];
	}

	const savedFontSize = localStorage.getItem('ccc_font_size');
	if (savedFontSize === 'sm' || savedFontSize === 'base' || savedFontSize === 'lg' || savedFontSize === 'xl') {
		fontSize = savedFontSize;
	}
}

async function fetchJson<T>(path: string): Promise<T> {
	const assetPath = path.replace(/^\//, '') as
		| 'data/ccc.json'
		| 'data/ccc-sample.json'
		| 'data/liturgical.json';
	const response = await fetch(asset(assetPath));
	if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
	return response.json() as Promise<T>;
}

export async function init() {
	if (typeof window === 'undefined') return;
	loadLocalPreferences();
	isLoading = true;
	error = null;

	try {
		let catechism: CatechismParagraph[];
		try {
			catechism = await fetchJson<CatechismParagraph[]>('/data/ccc.json');
		} catch {
			catechism = await fetchJson<CatechismParagraph[]>('/data/ccc-sample.json');
		}
		paragraphs = catechism;
		index = createCatechismIndex(catechism);
		liturgicalEntries = await fetchJson<LiturgicalEntry[]>('/data/liturgical.json');
	} catch (caught) {
		error = caught instanceof Error ? caught.message : 'Unable to load Catechism data.';
	} finally {
		isLoading = false;
	}
}

export function setBookmarks(next: number[]) {
	bookmarks = [...new Set(next)];
	if (typeof localStorage !== 'undefined') {
		localStorage.setItem('ccc_bookmarks_v1', JSON.stringify(bookmarks));
	}
}

export function toggleBookmark(id: number) {
	setBookmarks(bookmarks.includes(id) ? bookmarks.filter((bookmark) => bookmark !== id) : [...bookmarks, id]);
}

export function setFontSize(size: 'sm' | 'base' | 'lg' | 'xl') {
	fontSize = size;
	if (typeof localStorage !== 'undefined') localStorage.setItem('ccc_font_size', size);
}

export function setSearchQuery(query: string) {
	searchQuery = query;
}

export function setSelectedPillar(pillar: PillarId | null) {
	selectedPillar = pillar;
}

export function setSelectedLiturgicalId(id: string | null) {
	selectedLiturgicalId = id;
}

export function setActiveSectionFilter(
	filter: { part?: PillarId; section?: string; chapter?: string } | null
) {
	activeSectionFilter = filter;
}

export function setBookmarksOnly(enabled: boolean) {
	bookmarksOnly = enabled;
}

let filteredParagraphs = $derived.by(() => {
	let result = paragraphs;
	if (selectedPillar) result = result.filter((paragraph) => paragraph.part === selectedPillar);
	if (activeSectionFilter) {
		result = result.filter((paragraph) =>
			(!activeSectionFilter?.part || paragraph.part === activeSectionFilter.part) &&
			(!activeSectionFilter?.section || paragraph.section === activeSectionFilter.section) &&
			(!activeSectionFilter?.chapter || paragraph.chapter === activeSectionFilter.chapter)
		);
	}
	if (selectedLiturgicalId) {
		const entry = liturgicalEntries.find((item) => item.id === selectedLiturgicalId);
		if (entry) {
			const ids = new Set(entry.paragraphIds);
			result = result.filter((paragraph) => ids.has(paragraph.id));
		}
	}
	if (searchQuery.trim() && index) {
		result = searchCatechism(index, result, searchQuery, selectedPillar);
	}
	return result;
});

export function jumpToParagraph(id: number) {
	searchQuery = String(id);
	selectedPillar = null;
	selectedLiturgicalId = null;
	activeSectionFilter = null;
	bookmarksOnly = false;
	highlightedParagraphId = id;
	if (highlightTimer) clearTimeout(highlightTimer);
	highlightTimer = setTimeout(() => {
		highlightedParagraphId = null;
		highlightTimer = null;
	}, 2500);
}

export const catechismStore = {
	get paragraphs() { return paragraphs; },
	get liturgicalEntries() { return liturgicalEntries; },
	get searchQuery() { return searchQuery; },
	get selectedPillar() { return selectedPillar; },
	get selectedLiturgicalId() { return selectedLiturgicalId; },
	get activeSectionFilter() { return activeSectionFilter; },
	get bookmarks() { return bookmarks; },
	get fontSize() { return fontSize; },
	get isLoading() { return isLoading; },
	get error() { return error; },
	get filteredParagraphs() { return filteredParagraphs; },
	get highlightedParagraphId() { return highlightedParagraphId; },
	get bookmarksOnly() { return bookmarksOnly; },
	init,
	setBookmarks,
	toggleBookmark,
	setFontSize,
	setSearchQuery,
	setSelectedPillar,
	setSelectedLiturgicalId,
	setActiveSectionFilter,
	setBookmarksOnly,
	jumpToParagraph
};
