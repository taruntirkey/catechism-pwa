export interface PatristicEntry {
  id: string;
  father: string; // e.g., "St. Augustine of Hippo"
  era: "Apostolic" | "Ante-Nicene" | "Nicene & Post-Nicene";
  work: string; // e.g., "Confessions"
  reference: string; // e.g., "Book I, 1"
  text: string;
  citedInCcc: number[]; // e.g., [30, 2566] — clickable links back to CCC!
}
