
export interface JournalEntry {
  id: string;
  date: string;
  title: string;
  subjective: string;
  objective: string;
  assessment: string;
  plan: string;
}

export interface Patient {
  id: string;
  name: string;
  avatar: string;
  lastVisit: string;
  condition: string;
  journalEntries: JournalEntry[];
}
