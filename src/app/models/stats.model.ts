export interface SoftballStat {
  id: string;
  date: string;
  opponent: string;
  hits: number;
  atBats: number;
  runs: number;
  rbis: number;
}

export interface OutdoorGolfRound {
  id: string;
  date: string;
  course: string;
  score: number;
  pars: number;
  birdies: number;
  notes?: string;
}

export interface IndoorGolfRound {
  id: string;
  date: string;
  course: string;
  score: number;
  teammates: string[];
  notes?: string;
}

export interface AppStats {
  softball: SoftballStat[];
  outdoorGolf: OutdoorGolfRound[];
  indoorGolf: IndoorGolfRound[];
}
