export type PillarId = 1 | 2 | 3 | 4;

export interface PillarMeta {
	id: PillarId;
	title: string;
	subtitle: string;
	themeClass: string;
}

export interface CatechismParagraph {
	id: number;
	text: string;
	part: PillarId;
	section: string;
	chapter: string;
	article?: string;
	crossRefs: number[];
	scriptureRefs: string[];
}

export interface LiturgicalEntry {
	id: string;
	season: 'Advent' | 'Christmas' | 'Lent' | 'Easter' | 'Ordinary Time' | 'Solemnities';
	dayTitle: string;
	themeTitle: string;
	paragraphIds: number[];
}
