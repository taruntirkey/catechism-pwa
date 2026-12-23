import fs from "node:fs/promises";
import path from "node:path";

const CCC_PATH = path.resolve("static/data/ccc.json");
const OUT_PATH = path.resolve("static/data/fathers.json");

const FATHERS_CATALOG = [
  {
    name: "St. Clement of Rome",
    era: "Apostolic",
    defaultWork: "First Epistle to the Corinthians",
    patterns: [/Clement of Rome/i, /\b1 Clem/i],
  },
  {
    name: "St. Ignatius of Antioch",
    era: "Apostolic",
    defaultWork: "Epistles of Ignatius",
    patterns: [
      /Ignatius of Antioch/i,
      /\bIgn\.\s*(Eph|Magn|Trall|Rom|Phld|Smyrn|Pol)/i,
    ],
  },
  {
    name: "St. Polycarp",
    era: "Apostolic",
    defaultWork: "Epistle to the Philippians",
    patterns: [/Polycarp/i],
  },
  {
    name: "The Didache",
    era: "Apostolic",
    defaultWork: "Teaching of the Twelve Apostles",
    patterns: [/\bDidache\b/i],
  },
  {
    name: "St. Justin Martyr",
    era: "Ante-Nicene",
    defaultWork: "First Apology",
    patterns: [/Justin/i, /\b1 Apol/i],
  },
  {
    name: "St. Irenaeus of Lyons",
    era: "Ante-Nicene",
    defaultWork: "Against Heresies (Adversus Haereses)",
    patterns: [/Irenaeus/i, /Adv\.\s*haeres/i],
  },
  {
    name: "Tertullian",
    era: "Ante-Nicene",
    defaultWork: "Apologetic & Catechetical Works",
    patterns: [/Tertullian/i],
  },
  {
    name: "Clement of Alexandria",
    era: "Ante-Nicene",
    defaultWork: "Paedagogus / Stromata",
    patterns: [/Clement of Alexandria/i, /Paed\./i, /Strom\./i],
  },
  {
    name: "Origen",
    era: "Ante-Nicene",
    defaultWork: "Homilies & Commentaries",
    patterns: [/\bOrigen\b/i],
  },
  {
    name: "St. Cyprian of Carthage",
    era: "Ante-Nicene",
    defaultWork: "On the Unity of the Catholic Church",
    patterns: [/Cyprian/i, /De unit\.\s*eccl/i],
  },
  {
    name: "St. Athanasius",
    era: "Nicene & Post-Nicene",
    defaultWork: "On the Incarnation",
    patterns: [/Athanasius/i, /De inc\./i],
  },
  {
    name: "St. Hilary of Poitiers",
    era: "Nicene & Post-Nicene",
    defaultWork: "On the Trinity (De Trinitate)",
    patterns: [/Hilary/i],
  },
  {
    name: "St. Cyril of Jerusalem",
    era: "Nicene & Post-Nicene",
    defaultWork: "Catechetical Lectures",
    patterns: [/Cyril of Jerusalem/i, /Mystag\./i],
  },
  {
    name: "St. Basil the Great",
    era: "Nicene & Post-Nicene",
    defaultWork: "On the Holy Spirit",
    patterns: [/Basil/i, /De Spiritu Sancto/i],
  },
  {
    name: "St. Gregory of Nazianzus",
    era: "Nicene & Post-Nicene",
    defaultWork: "Theological Orations",
    patterns: [/Gregory of Nazianzus/i, /Orat\.\s*theol/i],
  },
  {
    name: "St. Gregory of Nyssa",
    era: "Nicene & Post-Nicene",
    defaultWork: "Great Catechetical Oration",
    patterns: [/Gregory of Nyssa/i],
  },
  {
    name: "St. Ambrose of Milan",
    era: "Nicene & Post-Nicene",
    defaultWork: "On the Sacraments & Mysteries",
    patterns: [/Ambrose/i, /De sacram/i, /De myst/i],
  },
  {
    name: "St. John Chrysostom",
    era: "Nicene & Post-Nicene",
    defaultWork: "Homilies on Scripture",
    patterns: [/Chrysostom/i, /In Matth/i, /In Jo/i],
  },
  {
    name: "St. Jerome",
    era: "Nicene & Post-Nicene",
    defaultWork: "Commentaries & Epistles",
    patterns: [/Jerome/i],
  },
  {
    name: "St. Augustine of Hippo",
    era: "Nicene & Post-Nicene",
    defaultWork: "Confessions & Theological Works",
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
    defaultWork: "Christological Treatises",
    patterns: [/Cyril of Alexandria/i],
  },
  {
    name: "St. Leo the Great",
    era: "Nicene & Post-Nicene",
    defaultWork: "Sermons & Tome of Leo",
    patterns: [/Leo the Great/i],
  },
  {
    name: "St. Gregory the Great",
    era: "Nicene & Post-Nicene",
    defaultWork: "Moralia in Job & Pastoral Rule",
    patterns: [/Gregory the Great/i, /Moralia/i],
  },
  {
    name: "St. Maximus the Confessor",
    era: "Nicene & Post-Nicene",
    defaultWork: "Chapters on Charity & Ambigua",
    patterns: [/Maximus the Confessor/i],
  },
  {
    name: "St. John Damascene",
    era: "Nicene & Post-Nicene",
    defaultWork: "Exposition of the Orthodox Faith",
    patterns: [/John Damascene/i, /John of Damascus/i, /De fide orth/i],
  },
];

const CURATED_ANTHOLOGY = [
  {
    id: "anthology-didache-two-ways",
    father: "The Didache",
    era: "Apostolic",
    work: "Teaching of the Twelve Apostles",
    reference: "Didache 1:1–2 • CCC 1696, 2196",
    text: "There are two ways, one of life and one of death, and there is a great difference between the two ways. The way of life is this: First, thou shalt love the God who made thee; second, thy neighbor as thyself; and all things whatsoever thou wouldst not have befall thyself, neither do thou to another.",
    citedInCcc: [1696, 2196],
  },
  {
    id: "anthology-didache-eucharist",
    father: "The Didache",
    era: "Apostolic",
    work: "Teaching of the Twelve Apostles",
    reference: "Didache 9:1–4 • CCC 1331, 1403",
    text: "As this broken bread was scattered upon the mountains and being gathered together became one, so may Thy Church be gathered together from the ends of the earth into Thy Kingdom; for Thine is the glory and the power through Jesus Christ forever.",
    citedInCcc: [1331, 1403],
  },
  {
    id: "anthology-ignatius-smyrnaeans",
    father: "St. Ignatius of Antioch",
    era: "Apostolic",
    work: "Letter to the Smyrnaeans",
    reference: "Smyrn. 8:1–2 • CCC 830, 886",
    text: "Wherever the bishop shall appear, there let the multitude also be; even as, wherever Jesus Christ is, there is the Catholic Church. It is not lawful without the bishop either to baptize or to celebrate a love-feast.",
    citedInCcc: [830, 886],
  },
  {
    id: "anthology-justin-sunday-eucharist",
    father: "St. Justin Martyr",
    era: "Ante-Nicene",
    work: "First Apology",
    reference: "1 Apol. 67 • CCC 1345, 2174",
    text: "On the day called Sunday, all who live in cities or in the country gather together to one place, and the memoirs of the apostles or the writings of the prophets are read, as long as time permits. Then, when the reader has ceased, the president verbally instructs, and exhorts to the imitation of these good things.",
    citedInCcc: [1345, 2174],
  },
  {
    id: "anthology-athanasius-incarnation",
    father: "St. Athanasius",
    era: "Nicene & Post-Nicene",
    work: "On the Incarnation",
    reference: "De inc. 54:3 • CCC 460",
    text: "For the Son of God became man so that we might become God. He manifested Himself by a body that we might receive the idea of the unseen Father; and He endured the insolence of men that we might inherit immortality.",
    citedInCcc: [460],
  },
  {
    id: "anthology-augustine-restless-heart",
    father: "St. Augustine of Hippo",
    era: "Nicene & Post-Nicene",
    work: "Confessions",
    reference: "Conf. 1, 1, 1 • CCC 30",
    text: "Great art Thou, O Lord, and greatly to be praised; great is Thy power, and Thy wisdom is infinite. Thou awakest us to delight in Thy praise; for Thou madest us for Thyself, and our heart is restless, until it repose in Thee.",
    citedInCcc: [30],
  },
  {
    id: "anthology-augustine-late-loved",
    father: "St. Augustine of Hippo",
    era: "Nicene & Post-Nicene",
    work: "Confessions",
    reference: "Conf. 10, 27, 38 • CCC 27, 1723",
    text: "Late have I loved Thee, O Beauty so ancient and so new; late have I loved Thee! And behold, Thou wert within, and I abroad, and there I searched for Thee. Thou calledst, and shoutedst, and burstest my deafness.",
    citedInCcc: [27, 1723],
  },
];

function cleanText(raw) {
  return (
    raw
      // Fix broken punctuation left where upstream JSON stripped <i> Latin/Greek terms
      .replace(/,\s*\.\s*(\d)/g, " $1")
      .replace(/\s+:\s+/g, ": ")
      .replace(/\(\s+(\d)/g, "($1")
      .replace(/\s{2,}/g, " ")
      .trim()
  );
}

function extractPatristicRef(text, fatherName, fallbackWork) {
  // Match Patrologia Graeca / Patrologia Latina citations like "PG 12, 320" or "PL 4, 519"
  const patrologia = text.match(/\b(P[GL]\s*\d+,\s*\d+[A-D]?)/);
  // Match parenthetical citation containing the Father's name
  const escaped = fatherName.split(" ").pop();
  const parenMatch = text.match(
    new RegExp(`\\(([^()]*${escaped}[^()]*)\\)`, "i"),
  );

  if (parenMatch) {
    const cleaned = parenMatch[1]
      .replace(/,\s*\./g, ",")
      .replace(/\s+/g, " ")
      .trim();
    return { work: fallbackWork, reference: cleaned };
  }
  if (patrologia) {
    return { work: fallbackWork, reference: patrologia[1] };
  }
  return { work: fallbackWork, reference: "Patristic Witness" };
}

async function main() {
  const raw = await fs.readFile(CCC_PATH, "utf8");
  const paragraphs = JSON.parse(raw);
  const extracted = [...CURATED_ANTHOLOGY];

  for (const p of paragraphs) {
    const text = p.text ?? "";
    for (const father of FATHERS_CATALOG) {
      if (father.patterns.some((rx) => rx.test(text))) {
        const { work, reference } = extractPatristicRef(
          text,
          father.name,
          father.defaultWork,
        );
        extracted.push({
          id: `${father.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-ccc-${p.id}`,
          father: father.name,
          era: father.era,
          work,
          reference: `${reference} • CCC ${p.id}`,
          text: cleanText(text),
          citedInCcc: [p.id],
        });
      }
    }
  }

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
    `Generated ${extracted.length} cleaned patristic entries across ${uniqueFathers} Church Fathers.`,
  );
}

main().catch((err) => {
  console.error("Failed to build fathers.json:", err);
  process.exit(1);
});
