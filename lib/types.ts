// CMS Types (Payload CMS 3)
export interface MediaDoc {
  id: string | number;
  url?: string;
  alt?: string;
  width?: number;
  height?: number;
}

export interface PostDoc {
  id: string | number;
  title: string;
  slug: string;
  publishedAt?: string;
  heroImage?: MediaDoc | string | null;
  content: any; // Lexical RichText node tree
  meta?: {
    title?: string;
    description?: string;
    image?: MediaDoc | string | null;
  };
  categories?: Array<{ id: string | number; title: string; slug: string }>;
  authors?: Array<{ id: string | number; name: string }>;
}

export interface RuleDoc {
  id: string | number;
  title: string;
  slug: string;
  order: number;
  summary?: string;
  content: any; // Lexical RichText node tree
  publishedAt?: string;
}

export interface PageDoc {
  id: string | number;
  title: string;
  slug: string;
  heroImage?: MediaDoc | string | null;
  content: any;
  publishedAt?: string;
}

// Service Types (Silver Cock Fantasy Service)
export interface ManagerCareerStats {
  guid: string;
  nickname: string;
  seasonsCount: number;
  firstSeason: number;
  lastSeason: number;
  championships: number;
  podiums: number;
  sackos: number;
  wins: number;
  losses: number;
  ties: number;
  winPercentage: number;
  totalPointsFor: number;
  totalPointsAgainst: number;
  pointsPerGame: number;
  totalMatchups: number;
}

export interface RecordItem {
  managerName?: string;
  teamName?: string;
  season: number;
  week?: number;
  score?: number;
  opponentName?: string;
  opponentScore?: number;
  margin?: number;
  combinedScore?: number;
  ppg?: number;
  regularSeasonRank?: number;
  finalRank?: number;
}

export interface LeagueRecordsResponse {
  leagueId: string;
  leagueName: string;
  records: {
    highestScores: RecordItem[];
    lowestScores: RecordItem[];
    biggestBlowouts: RecordItem[];
    closestNailbiters: RecordItem[];
    shootouts: RecordItem[];
    toughLuckLosses: RecordItem[];
    luckyWins: RecordItem[];
    highestScoringSeasons: RecordItem[];
    worstWinners: RecordItem[];
    highestDildos: RecordItem[];
    lowestDildos: RecordItem[];
    biggestChokes: RecordItem[];
    unluckiestSchedules: RecordItem[];
    luckiestSchedules: RecordItem[];
  };
}

export interface HeadToHeadRecord {
  manager1Guid: string;
  manager1Name: string;
  manager2Guid: string;
  manager2Name: string;
  manager1Wins: number;
  manager2Wins: number;
  ties: number;
  totalMatchups: number;
  manager1Points: number;
  manager2Points: number;
}

export interface SeasonHistoryItem {
  season: number;
  leagueId: string;
  name: string;
  numTeams: number;
  champion?: {
    guid: string;
    managerName: string;
    teamName: string;
  };
  sacko?: {
    guid: string;
    managerName: string;
    teamName: string;
  };
}

export interface MatchupItem {
  week: number;
  isPlayoffs: boolean;
  team1: {
    name: string;
    manager: string;
    points: number;
  };
  team2?: {
    name: string;
    manager: string;
    points: number;
  };
  winnerName?: string;
}
