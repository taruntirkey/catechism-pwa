import type { PillarId, PillarMeta } from '../types/catechism';

export interface PillarConstant extends PillarMeta {
	subtitle: string;
	paragraphRange: readonly [number, number];
	colors: {
		text: string;
		background: string;
		border: string;
	};
}

export const PILLARS: readonly PillarConstant[] = [
	{
		id: 1,
		title: 'Part One: The Profession of Faith',
		subtitle: 'What we believe',
		themeClass: 'pillar-1',
		paragraphRange: [1, 1065],
		colors: { text: 'text-blue-700 dark:text-blue-400', background: 'bg-blue-50 dark:bg-blue-950', border: 'border-blue-700 dark:border-blue-400' }
	},
	{
		id: 2,
		title: 'Part Two: The Celebration of the Christian Mystery',
		subtitle: 'How we worship',
		themeClass: 'pillar-2',
		paragraphRange: [1066, 1690],
		colors: { text: 'text-rose-700 dark:text-rose-400', background: 'bg-rose-50 dark:bg-rose-950', border: 'border-rose-700 dark:border-rose-400' }
	},
	{
		id: 3,
		title: 'Part Three: Life in Christ',
		subtitle: 'How we live',
		themeClass: 'pillar-3',
		paragraphRange: [1691, 2557],
		colors: { text: 'text-emerald-700 dark:text-emerald-400', background: 'bg-emerald-50 dark:bg-emerald-950', border: 'border-emerald-700 dark:border-emerald-400' }
	},
	{
		id: 4,
		title: 'Part Four: Christian Prayer',
		subtitle: 'How we pray',
		themeClass: 'pillar-4',
		paragraphRange: [2558, 2865],
		colors: { text: 'text-amber-700 dark:text-amber-400', background: 'bg-amber-50 dark:bg-amber-950', border: 'border-amber-700 dark:border-amber-400' }
	}
] satisfies readonly PillarConstant[];

export const PILLARS_BY_ID = Object.fromEntries(PILLARS.map((pillar) => [pillar.id, pillar])) as Record<
	PillarId,
	PillarConstant
>;
