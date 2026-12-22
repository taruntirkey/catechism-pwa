import type { CatechismParagraph, PillarId } from '../types/catechism';

export interface TocArticle {
	title: string;
	startId: number;
}

export interface TocChapter {
	title: string;
	startId: number;
	articles: TocArticle[];
}

export interface TocSection {
	title: string;
	startId: number;
	chapters: TocChapter[];
}

export interface TocPart {
	id: PillarId;
	title: string;
	startId: number;
	sections: TocSection[];
}

const partTitles: Record<PillarId, string> = {
	1: 'Part One: The Profession of Faith',
	2: 'Part Two: The Celebration of the Christian Mystery',
	3: 'Part Three: Life in Christ',
	4: 'Part Four: Christian Prayer'
};

const firstParagraphByPart: Record<PillarId, number> = { 1: 1, 2: 1066, 3: 1691, 4: 2558 };

export function buildTableOfContents(paragraphs: CatechismParagraph[]): TocPart[] {
	const parts = new Map<PillarId, CatechismParagraph[]>();
	for (const paragraph of paragraphs) {
		const part = parts.get(paragraph.part) ?? [];
		part.push(paragraph);
		parts.set(paragraph.part, part);
	}

	return ([1, 2, 3, 4] as PillarId[]).flatMap((id) => {
		const partParagraphs = (parts.get(id) ?? []).sort((a, b) => a.id - b.id);
		if (!partParagraphs.length) return [];

		const sections = new Map<string, CatechismParagraph[]>();
		for (const paragraph of partParagraphs) {
			const sectionName = paragraph.section || 'Other';
			sections.set(sectionName, [...(sections.get(sectionName) ?? []), paragraph]);
		}

		const sectionNodes: TocSection[] = [...sections].map(([sectionTitle, sectionParagraphs]) => {
			const chapters = new Map<string, CatechismParagraph[]>();
			for (const paragraph of sectionParagraphs) {
				const chapterTitle = paragraph.chapter || 'Other';
				chapters.set(chapterTitle, [...(chapters.get(chapterTitle) ?? []), paragraph]);
			}

			const chapterNodes: TocChapter[] = [...chapters].map(([chapterTitle, chapterParagraphs]) => {
				const articles = new Map<string, CatechismParagraph[]>();
				for (const paragraph of chapterParagraphs) {
					const articleTitle = paragraph.article || 'General';
					articles.set(articleTitle, [...(articles.get(articleTitle) ?? []), paragraph]);
				}

				return {
					title: chapterTitle,
					startId: chapterParagraphs[0].id,
					articles: [...articles].map(([title, articleParagraphs]) => ({
						title,
						startId: articleParagraphs[0].id
					}))
				};
			});

			return {
				title: sectionTitle,
				startId: sectionParagraphs[0].id,
				chapters: chapterNodes
			};
		});

		return [{
			id,
			title: partTitles[id],
			startId: partParagraphs[0]?.id ?? firstParagraphByPart[id],
			sections: sectionNodes
		}];
	});
}
