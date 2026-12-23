import fs from "node:fs/promises";
import path from "node:path";

const CCC_PATH = path.resolve("static/data/ccc.json");
const OUT_PATH = path.resolve("static/data/fathers.json");

// Major Church Fathers cited in the CCC with their historical era
const FATHERS_CATALOG = [
  {
    name: "St. Clement of Rome",
    era: "Apostolic",
    patterns: [/Clement of Rome/i, /\b1 Clem/i],
  },
  {
    name: "St. Ignatius of Antioch",
    era: "Apostolic",
    patterns: [
      /Ignatius of Antioch/i,
      /\bIgn\.\s*(Eph|Magn|Trall|Rom|Phld|Smyrn|Pol)/i,
    ],
  },
  { name: "St. Polycarp", era: "Apostolic", patterns: [/Polycarp/i] },
  { name: "The Didache", era: "Apostolic", patterns: [/\bDidache\b/i] },
  {
    name: "St. Justin Martyr",
    era: "Ante-Nicene",
    patterns: [/Justin/i, /\b1 Apol/i],
  },
  {
    name: "St. Irenaeus of Lyons",
    era: "Ante-Nicene",
    patterns: [/Irenaeus/i, /Adv\.\s*Haeres/i],
  },
  { name: "Tertullian", era: "Ante-Nicene", patterns: [/Tertullian/i] },
  {
    name: "Clement of Alexandria",
    era: "Ante-Nicene",
    patterns: [/Clement of Alexandria/i, /Paed\./i, /Strom\./i],
  },
  { name: "Origen", era: "Ante-Nicene", patterns: [/\bOrigen\b/i] },
  {
    name: "St. Cyprian of Carthage",
    era: "Ante-Nicene",
    patterns: [/Cyprian/i, /De unit\.\s*Eccl/i],
  },
  {
    name: "St. Athanasius",
    era: "Nicene & Post-Nicene",
    patterns: [/Athanasius/i, /De inc\./i],
  },
  {
    name: "St. Hilary of Poitiers",
    era: "Nicene & Post-Nicene",
    patterns: [/Hilary/i],
  },
  {
    name: "St. Cyril of Jerusalem",
    era: "Nicene & Post-Nicene",
    patterns: [/Cyril of Jerusalem/i, /Catech\./i],
  },
  {
    name: "St. Basil the Great",
    era: "Nicene & Post-Nicene",
    patterns: [/Basil/i, /De Spiritu Sancto/i],
  },
  {
    name: "St. Gregory of Nazianzus",
    era: "Nicene & Post-Nicene",
    patterns: [/Gregory of Nazianzus/i, /Orat\.\s*theol/i],
  },
  {
    name: "St. Gregory of Nyssa",
    era: "Nicene & Post-Nicene",
    patterns: [/Gregory of Nyssa/i],
  },
  {
    name: "St. Ambrose of Milan",
    era: "Nicene & Post-Nicene",
    patterns: [/Ambrose/i, /De sacram/i, /De myst/i],
  },
  {
    name: "St. John Chrysostom",
    era: "Nicene & Post-Nicene",
    patterns: [/Chrysostom/i, /In Matth/i, /In Jo/i],
  },
  { name: "St. Jerome", era: "Nicene & Post-Nicene", patterns: [/Jerome/i] },
  {
    name: "St. Augustine of Hippo",
    era: "Nicene & Post-Nicene",
    patterns: [
      /Augustine/i,
      /\bConf\./i,
      /De civ\.\s*Dei/i,
      /De Trin/i,
      /Enarr\.\s*in\s*Ps/i,
    ],
  },
  {
    name: "St. Cyril of Alexandria",
    era: "Nicene & Post-Nicene",
    patterns: [/Cyril of Alexandria/i],
  },
  {
    name: "St. Leo the Great",
    era: "Nicene & Post-Nicene",
    patterns: [/Leo the Great/i],
  },
  {
    name: "St. Gregory the Great",
    era: "Nicene & Post-Nicene",
    patterns: [/Gregory the Great/i, /Moralia/i],
  },
  {
    name: "St. Maximus the Confessor",
    era: "Nicene & Post-Nicene",
    patterns: [/Maximus the Confessor/i],
  },
  {
    name: "St. John Damascene",
    era: "Nicene & Post-Nicene",
    patterns: [/John Damascene/i, /John of Damascus/i, /De fide orth/i],
  },
];

async function main() {
  const raw = await fs.readFile(CCC_PATH, "utf8");
  const paragraphs = JSON.parse(raw);

  const extracted = [];

  for (const p of paragraphs) {
    // Search across paragraph text and any footnote/reference fields present in ccc.json
    const haystack = [
      p.text ?? "",
      ...(Array.isArray(p.footnotes) ? p.footnotes : []),
      ...(Array.isArray(p.scriptureRefs) ? p.scriptureRefs : []),
    ].join(" ");

    for (const father of FATHERS_CATALOG) {
      if (father.patterns.some((rx) => rx.test(haystack))) {
        extracted.push({
          id: `${father.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-ccc-${p.id}`,
          father: father.name,
          era: father.era,
          work: p.chapter || p.section || "Catechism Citation",
          reference: `Cited in CCC ${p.id}`,
          text: p.text,
          citedInCcc: [p.id],
        });
      }
    }
  }

  // Sort chronologically by era, then alphabetically by Father name, then by CCC paragraph ID
  const eraOrder = {
    Apostolic: 1,
    "Ante-Nicene": 2,
    "Nicene & Post-Nicene": 3,
  };
  extracted.sort(
    (a, b) =>
      eraOrder[a.era] - eraOrder[b.era] ||
      a.father.localeCompare(b.father) ||
      a.citedInCcc[0] - b.citedInCcc[0],
  );

  await fs.writeFile(OUT_PATH, JSON.stringify(extracted, null, 2), "utf8");

  const uniqueFathers = new Set(extracted.map((e) => e.father)).size;
  console.log(
    `Generated ${extracted.length} patristic entries across ${uniqueFathers} Church Fathers -> ${OUT_PATH}`,
  );
}

main().catch((err) => {
  console.error("Failed to build fathers.json:", err);
  process.exit(1);
});
