export type PatristicEra = 'Apostolic' | 'Ante-Nicene' | 'Nicene & Post-Nicene';

export interface PatristicEntry {
	id: string;
	father: string;
	era: PatristicEra;
	work: string;
	reference: string;
	text: string;
	citedInCcc: number[];
}
