import { mkdir, writeFile } from 'node:fs/promises';
import { gunzip } from 'node:zlib';
import { promisify } from 'node:util';

const gunzipAsync = promisify(gunzip);

const sources = [
	'https://raw.githubusercontent.com/saadjsct/ccc-json/main/parse-english/catechism.json',
	'https://raw.githubusercontent.com/saadjsct/ccc-json/main/compressed_json_data/english-ccc.json.gz'
];

const partFor = (id) => (id <= 1065 ? 1 : id <= 1690 ? 2 : id <= 2557 ? 3 : 4);

const textFromObjects = (objects = []) =>
	objects
		.filter((object) => object.object_type === 'text')
		.map((object) => object.text)
		.filter(Boolean)
		.join(' ')
		.replace(/\s+/g, ' ')
		.trim();

const paragraphText = (paragraph) =>
	(Array.isArray(paragraph.elements) ? paragraph.elements : [])
		.map((element) => textFromObjects(element.objects))
		.filter(Boolean)
		.join('\n')
		.trim();

const extractInlineCrossRefs = (text) => {
	const refs = new Set();
	for (const match of text.matchAll(/(?:Cf\.?|see)\s+(?:CCC\s*)?(?:nos\.?\s*)?([0-9][0-9,\s;–—-]*)/gi)) {
		for (const number of match[1].match(/\d+/g) ?? []) refs.add(Number(number));
	}
	return refs;
};

const scripturePattern =
	/(?:[1-3]\s)?(?:Gen(?:esis)?|Ex(?:odus)?|Lev(?:iticus)?|Num(?:bers)?|Deut(?:eronomy)?|Josh(?:ua)?|Judg(?:es)?|[12]\s*(?:Sam(?:uel)?|Kgs?|Chr(?:onicles)?|Cor(?:inthians)?|Thess(?:alonians)?|Tim(?:othy)?|Pt(?:er)?|Jn)|Ps(?:alm)?s?|Prov(?:erbs)?|Wis(?:dom)?|Sir(?:ach)?|Isa(?:iah)?|Jer(?:emiah)?|Ezek(?:iel)?|Dan(?:iel)?|Hos(?:ea)?|Joel|Amos|Obad(?:iah)?|Jon(?:ah)?|Mic(?:ah)?|Nah(?:um)?|Hab(?:akkuk)?|Zeph(?:aniah)?|Hag(?:gai)?|Zech(?:ariah)?|Mal(?:achi)?|Mt|Matt(?:hew)?|Mk|Mark|Lk|Luke|Jn|John|Acts|Rom(?:ans)?|Gal(?:atians)?|Eph(?:esians)?|Phil(?:ippians)?|Col(?:ossians)?|Heb(?:rews)?|Jam(?:es)?|Jude|Rev(?:elation)?|Apoc(?:alypse)?)[ .]*\d+(?:[:]\d+(?:-\d+)?)?/gi;

const extractScriptureRefs = (footnotes = [], text = '') => {
	const refs = new Set();
	for (const footnote of footnotes) {
		const definition = footnote.definition ?? '';
		if (!/(?:Council|Catechism|Letter|Enchiridion|Pastoral|Decree)/i.test(definition)) {
			for (const match of definition.match(scripturePattern) ?? []) refs.add(match.trim());
		}
	}
	for (const match of text.match(scripturePattern) ?? []) refs.add(match.trim());
	return [...refs];
};

const normalizeSource = (source) => {
	if (Array.isArray(source)) return source;
	if (Array.isArray(source.paragraphs)) return source.paragraphs;
	for (const value of Object.values(source)) {
		if (Array.isArray(value) && value.some((item) => item && (item.number || item.id))) return value;
	}
	throw new Error('Could not find an array of paragraphs in the source JSON.');
};

const findTocEntry = (toc, id, level) =>
	toc
		.filter((entry) => entry.absolute_level === level && entry.range?.[0] <= id && entry.range?.[1] >= id)
		.sort((a, b) => (b.range?.[1] - b.range?.[0] || 0) - (a.range?.[1] - a.range?.[0] || 0))
		.at(-1)?.name ?? '';

async function fetchJson(url) {
	const response = await fetch(url);
	if (!response.ok) throw new Error(`${response.status} ${response.statusText} fetching ${url}`);
	if (url.endsWith('.gz')) {
		const decompressed = await gunzipAsync(Buffer.from(await response.arrayBuffer()));
		return JSON.parse(decompressed.toString('utf8'));
	}
	return JSON.parse(await response.text());
}

const source = await (async () => {
	let lastError;
	for (const url of sources) {
		try {
			return await fetchJson(url);
		} catch (error) {
			lastError = error;
		}
	}
	throw lastError;
})();

const paragraphs = normalizeSource(source);
const toc = Array.isArray(source.toc) ? source.toc : [];
const mapped = [];

for (let id = 1; id <= 2865; id++) {
	const paragraph =
		paragraphs.find((item) => Number(item.number ?? item.id ?? item.paragraphNumber ?? item.paragraph) === id) ??
		null;
	if (!paragraph) continue;

	const text = paragraphText(paragraph) ||
		String(paragraph.text ?? paragraph.content ?? paragraph.body ?? '').trim();
	const sourceCrossRefs = Array.isArray(paragraph.cr) ? paragraph.cr : [];
	const crossRefs = [...new Set([...sourceCrossRefs.map(Number).filter(Number.isFinite), ...extractInlineCrossRefs(text)])]
		.sort((a, b) => a - b);
	const scriptureRefs = extractScriptureRefs(paragraph.footnotes, text);

	mapped.push({
		id,
		text,
		part: partFor(id),
		section: findTocEntry(toc, id, 2) || (id <= 25 ? 'Prologue' : `Part ${partFor(id)}`),
		chapter: findTocEntry(toc, id, 3) || '',
		...(findTocEntry(toc, id, 4) ? { article: findTocEntry(toc, id, 4) } : {}),
		crossRefs,
		scriptureRefs
	});
}

await mkdir('static/data', { recursive: true });
await writeFile('static/data/ccc.json', JSON.stringify(mapped));
console.log(`Wrote ${mapped.length} Catechism paragraphs to static/data/ccc.json`);
