export type AbbreviationGroupName = 'General' | 'Bible Books' | 'Church Documents';

export interface AbbreviationEntry {
	code: string;
	name: string;
	meaning: string;
}

export const ABBREVIATIONS: Record<string, AbbreviationEntry> = {
	'cf.': { code: 'cf.', name: 'Confer', meaning: 'compare with / see also' },
	'ibid.': { code: 'ibid.', name: 'Ibidem', meaning: 'in the same source just cited' },
	'ff.': { code: 'ff.', name: 'And following', meaning: 'and following paragraphs/verses' },
	'art.': { code: 'art.', name: 'Article', meaning: 'article' },
	'can.': { code: 'can.', name: 'Canon', meaning: 'canon' },
	Gen: { code: 'Gen', name: 'Genesis', meaning: 'Book of Genesis' },
	Ex: { code: 'Ex', name: 'Exodus', meaning: 'Book of Exodus' },
	Lev: { code: 'Lev', name: 'Leviticus', meaning: 'Book of Leviticus' },
	Num: { code: 'Num', name: 'Numbers', meaning: 'Book of Numbers' },
	Deut: { code: 'Deut', name: 'Deuteronomy', meaning: 'Book of Deuteronomy' },
	Josh: { code: 'Josh', name: 'Joshua', meaning: 'Book of Joshua' },
	Judg: { code: 'Judg', name: 'Judges', meaning: 'Book of Judges' },
	Ruth: { code: 'Ruth', name: 'Ruth', meaning: 'Book of Ruth' },
	'1 Sam': { code: '1 Sam', name: '1 Samuel', meaning: 'First Book of Samuel' },
	'2 Sam': { code: '2 Sam', name: '2 Samuel', meaning: 'Second Book of Samuel' },
	'1 Kgs': { code: '1 Kgs', name: '1 Kings', meaning: 'First Book of Kings' },
	'2 Kgs': { code: '2 Kgs', name: '2 Kings', meaning: 'Second Book of Kings' },
	'1 Chr': { code: '1 Chr', name: '1 Chronicles', meaning: 'First Book of Chronicles' },
	'2 Chr': { code: '2 Chr', name: '2 Chronicles', meaning: 'Second Book of Chronicles' },
	Ezra: { code: 'Ezra', name: 'Ezra', meaning: 'Book of Ezra' },
	Neh: { code: 'Neh', name: 'Nehemiah', meaning: 'Book of Nehemiah' },
	Tob: { code: 'Tob', name: 'Tobit', meaning: 'Book of Tobit' },
	Jdt: { code: 'Jdt', name: 'Judith', meaning: 'Book of Judith' },
	Est: { code: 'Est', name: 'Esther', meaning: 'Book of Esther' },
	'1 Macc': { code: '1 Macc', name: '1 Maccabees', meaning: 'First Book of Maccabees' },
	'2 Macc': { code: '2 Macc', name: '2 Maccabees', meaning: 'Second Book of Maccabees' },
	Job: { code: 'Job', name: 'Job', meaning: 'Book of Job' },
	Ps: { code: 'Ps', name: 'Psalms', meaning: 'Book of Psalms' },
	Prov: { code: 'Prov', name: 'Proverbs', meaning: 'Book of Proverbs' },
	Eccl: { code: 'Eccl', name: 'Ecclesiastes', meaning: 'Book of Ecclesiastes' },
	Song: { code: 'Song', name: 'Song of Songs', meaning: 'Song of Songs' },
	Wis: { code: 'Wis', name: 'Wisdom', meaning: 'Book of Wisdom' },
	Sir: { code: 'Sir', name: 'Sirach', meaning: 'Book of Sirach' },
	Isa: { code: 'Isa', name: 'Isaiah', meaning: 'Book of Isaiah' },
	Jer: { code: 'Jer', name: 'Jeremiah', meaning: 'Book of Jeremiah' },
	Lam: { code: 'Lam', name: 'Lamentations', meaning: 'Book of Lamentations' },
	Bar: { code: 'Bar', name: 'Baruch', meaning: 'Book of Baruch' },
	Ezek: { code: 'Ezek', name: 'Ezekiel', meaning: 'Book of Ezekiel' },
	Dan: { code: 'Dan', name: 'Daniel', meaning: 'Book of Daniel' },
	Hos: { code: 'Hos', name: 'Hosea', meaning: 'Book of Hosea' },
	Joel: { code: 'Joel', name: 'Joel', meaning: 'Book of Joel' },
	Amos: { code: 'Amos', name: 'Amos', meaning: 'Book of Amos' },
	Obad: { code: 'Obad', name: 'Obadiah', meaning: 'Book of Obadiah' },
	Jonah: { code: 'Jonah', name: 'Jonah', meaning: 'Book of Jonah' },
	Mic: { code: 'Mic', name: 'Micah', meaning: 'Book of Micah' },
	Nah: { code: 'Nah', name: 'Nahum', meaning: 'Book of Nahum' },
	Hab: { code: 'Hab', name: 'Habakkuk', meaning: 'Book of Habakkuk' },
	Zeph: { code: 'Zeph', name: 'Zephaniah', meaning: 'Book of Zephaniah' },
	Hag: { code: 'Hag', name: 'Haggai', meaning: 'Book of Haggai' },
	Zech: { code: 'Zech', name: 'Zechariah', meaning: 'Book of Zechariah' },
	Mal: { code: 'Mal', name: 'Malachi', meaning: 'Book of Malachi' },
	Mt: { code: 'Mt', name: 'Gospel of Matthew', meaning: 'Gospel according to Matthew' },
	Mk: { code: 'Mk', name: 'Gospel of Mark', meaning: 'Gospel according to Mark' },
	Lk: { code: 'Lk', name: 'Gospel of Luke', meaning: 'Gospel according to Luke' },
	Jn: { code: 'Jn', name: 'Gospel of John', meaning: 'Gospel according to John' },
	Acts: { code: 'Acts', name: 'Acts of the Apostles', meaning: 'Acts of the Apostles' },
	Rom: { code: 'Rom', name: 'Romans', meaning: 'Letter to the Romans' },
	'1 Cor': { code: '1 Cor', name: '1 Corinthians', meaning: 'First Letter to the Corinthians' },
	'2 Cor': { code: '2 Cor', name: '2 Corinthians', meaning: 'Second Letter to the Corinthians' },
	Gal: { code: 'Gal', name: 'Galatians', meaning: 'Letter to the Galatians' },
	Eph: { code: 'Eph', name: 'Ephesians', meaning: 'Letter to the Ephesians' },
	Phil: { code: 'Phil', name: 'Philippians', meaning: 'Letter to the Philippians' },
	Col: { code: 'Col', name: 'Colossians', meaning: 'Letter to the Colossians' },
	'1 Thess': { code: '1 Thess', name: '1 Thessalonians', meaning: 'First Letter to the Thessalonians' },
	'2 Thess': { code: '2 Thess', name: '2 Thessalonians', meaning: 'Second Letter to the Thessalonians' },
	'1 Tim': { code: '1 Tim', name: '1 Timothy', meaning: 'First Letter to Timothy' },
	'2 Tim': { code: '2 Tim', name: '2 Timothy', meaning: 'Second Letter to Timothy' },
	Titus: { code: 'Titus', name: 'Titus', meaning: 'Letter to Titus' },
	Phlm: { code: 'Phlm', name: 'Philemon', meaning: 'Letter to Philemon' },
	Heb: { code: 'Heb', name: 'Hebrews', meaning: 'Letter to the Hebrews' },
	Jas: { code: 'Jas', name: 'James', meaning: 'Letter of James' },
	'1 Pet': { code: '1 Pet', name: '1 Peter', meaning: 'First Letter of Peter' },
	'2 Pet': { code: '2 Pet', name: '2 Peter', meaning: 'Second Letter of Peter' },
	'1 Jn': { code: '1 Jn', name: '1 John', meaning: 'First Letter of John' },
	'2 Jn': { code: '2 Jn', name: '2 John', meaning: 'Second Letter of John' },
	'3 Jn': { code: '3 Jn', name: '3 John', meaning: 'Third Letter of John' },
	Jude: { code: 'Jude', name: 'Jude', meaning: 'Letter of Jude' },
	Rev: { code: 'Rev', name: 'Revelation', meaning: 'Book of Revelation' },
	LG: { code: 'LG', name: 'Lumen Gentium', meaning: 'Dogmatic Constitution on the Church' },
	DV: { code: 'DV', name: 'Dei Verbum', meaning: 'Dogmatic Constitution on Divine Revelation' },
	SC: { code: 'SC', name: 'Sacrosanctum Concilium', meaning: 'Constitution on the Sacred Liturgy' },
	GS: { code: 'GS', name: 'Gaudium et Spes', meaning: 'Pastoral Constitution on the Church in the Modern World' },
	AG: { code: 'AG', name: 'Ad Gentes', meaning: 'Decree on the Church’s Missionary Activity' },
	UR: { code: 'UR', name: 'Unitatis Redintegratio', meaning: 'Decree on Ecumenism' },
	CIC: { code: 'CIC', name: 'Codex Iuris Canonici', meaning: 'Code of Canon Law' },
	DS: { code: 'DS', name: 'Denzinger-Schönmetzer', meaning: 'Enchiridion Symbolorum' }
};

export const ABBREVIATION_GROUPS: Record<AbbreviationGroupName, AbbreviationEntry[]> = {
	General: ['cf.', 'ibid.', 'ff.', 'art.', 'can.'].map((code) => ABBREVIATIONS[code]),
	'Bible Books': Object.values(ABBREVIATIONS).filter((entry) =>
		!['cf.', 'ibid.', 'ff.', 'art.', 'can.', 'LG', 'DV', 'SC', 'GS', 'AG', 'UR', 'CIC', 'DS'].includes(entry.code)
	),
	'Church Documents': ['LG', 'DV', 'SC', 'GS', 'AG', 'UR', 'CIC', 'DS'].map((code) => ABBREVIATIONS[code])
};

export function expandAbbreviation(code: string): string | null {
	const entry = ABBREVIATIONS[code.trim()];
	return entry ? `${entry.name} — ${entry.meaning}` : null;
}
