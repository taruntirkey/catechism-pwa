import MiniSearch from 'minisearch';
import type { CatechismParagraph, PillarId } from '../types/catechism';

export type CatechismIndex = MiniSearch<CatechismParagraph>;

export function parseNumberQuery(query: string): number[] | null {
	const trimmed = query.trim();
	if (!trimmed || !/^[\d\s,\-]+$/.test(trimmed)) return null;

	const ids = new Set<number>();
	for (const item of trimmed.split(',')) {
		const value = item.trim();
		if (!value) continue;

		const range = /^(\d+)\s*-\s*(\d+)$/.exec(value);
		if (range) {
			const start = Number(range[1]);
			const end = Number(range[2]);
			if (start > 2865 || end > 2865 || start < 1 || end < 1) continue;
			for (let id = Math.min(start, end); id <= Math.max(start, end); id++) ids.add(id);
			continue;
		}

		if (/^\d+$/.test(value)) {
			const id = Number(value);
			if (id >= 1 && id <= 2865) ids.add(id);
		}
	}

	return trimmed.split(',').some((item) => item.trim()) ? [...ids].sort((a, b) => a - b) : null;
}

export function extractExactPhrases(query: string): string[] {
	return [...query.matchAll(/"([^"]+)"/g)]
		.map((match) => match[1].trim())
		.filter(Boolean);
}

export function createCatechismIndex(paragraphs: CatechismParagraph[]): CatechismIndex {
	const index = new MiniSearch<CatechismParagraph>({
		idField: 'id',
		fields: ['text', 'section', 'chapter', 'article', 'scriptureRefs'],
		storeFields: ['id'],
		extractField(document, fieldName) {
			const value = document[fieldName as keyof CatechismParagraph];
			return Array.isArray(value) ? value.join(' ') : String(value ?? '');
		}
	});
	index.addAll(paragraphs);
	return index;
}

export function searchCatechism(
	index: CatechismIndex,
	paragraphs: CatechismParagraph[],
	query: string,
	pillar?: PillarId | null
): CatechismParagraph[];
export function searchCatechism(
	paragraphs: CatechismParagraph[],
	index: CatechismIndex,
	query: string,
	pillar?: PillarId | null
): CatechismParagraph[];
export function searchCatechism(
	indexOrParagraphs: CatechismIndex | CatechismParagraph[],
	paragraphsOrIndex: CatechismParagraph[] | CatechismIndex,
	query: string,
	pillar: PillarId | null = null
): CatechismParagraph[] {
	const index = Array.isArray(indexOrParagraphs)
		? (paragraphsOrIndex as CatechismIndex)
		: indexOrParagraphs;
	const paragraphs = Array.isArray(indexOrParagraphs)
		? indexOrParagraphs
		: (paragraphsOrIndex as CatechismParagraph[]);

	const pillarFiltered = pillar ? paragraphs.filter((paragraph) => paragraph.part === pillar) : paragraphs;
	const trimmed = query.trim();
	if (!trimmed) return pillarFiltered;

	const numberIds = parseNumberQuery(trimmed);
	if (numberIds) {
		const allowed = new Set(numberIds);
		return pillarFiltered.filter((paragraph) => allowed.has(paragraph.id));
	}

	const phrases = extractExactPhrases(trimmed);
	let candidates = pillarFiltered;
	for (const phrase of phrases) {
		const needle = phrase.toLocaleLowerCase();
		candidates = candidates.filter((paragraph) =>
			`${paragraph.text} ${paragraph.section} ${paragraph.chapter} ${paragraph.article ?? ''}`
				.toLocaleLowerCase()
				.includes(needle)
		);
	}

	const keywordQuery = trimmed.replace(/"[^"]+"/g, ' ').trim();
	if (!keywordQuery) return candidates;

	const allowedIds = new Set(candidates.map((paragraph) => paragraph.id));
	const ranked = index.search(keywordQuery, { prefix: true, fuzzy: 0.2 });
	const rank = new Map(ranked.map((result, position) => [Number(result.id), position]));
	return candidates
		.filter((paragraph) => allowedIds.has(paragraph.id) && rank.has(paragraph.id))
		.sort((a, b) => (rank.get(a.id) ?? 0) - (rank.get(b.id) ?? 0));
}

export function highlightMatches(text: string, query: string): string {
	const escapedTerms = [
		...extractExactPhrases(query),
		...query
			.replace(/"[^"]+"/g, ' ')
			.split(/\s+/)
			.filter((term) => term && !parseNumberQuery(term))
	].filter((term, position, terms) => terms.indexOf(term) === position);

	if (!escapedTerms.length) return text.replace(/[&<>"']/g, (character) => ({
		'&': '&amp;',
		'<': '&lt;',
		'>': '&gt;',
		'"': '&quot;',
		"'": '&#39;'
	}[character] ?? character));

	const pattern = escapedTerms
		.map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
		.join('|');
	const matcher = new RegExp(pattern, 'gi');
	const escapeHtml = (value: string) =>
		value.replace(/[&<>"']/g, (character) => ({
			'&': '&amp;',
			'<': '&lt;',
			'>': '&gt;',
			'"': '&quot;',
			"'": '&#39;'
		}[character] ?? character));

	let output = '';
	let lastIndex = 0;
	for (const match of text.matchAll(new RegExp(matcher.source, 'gi'))) {
		const index = match.index ?? 0;
		output += escapeHtml(text.slice(lastIndex, index));
		output += `<mark>${escapeHtml(match[0])}</mark>`;
		lastIndex = index + match[0].length;
	}
	output += escapeHtml(text.slice(lastIndex));
	return output;
}
