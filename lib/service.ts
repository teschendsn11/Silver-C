import {
  ManagerCareerStats,
  LeagueRecordsResponse,
  HeadToHeadRecord,
  SeasonHistoryItem,
  MatchupItem,
} from "./types";

const SERVICE_URL = process.env.NEXT_PUBLIC_SERVICE_URL || "http://localhost:4000";
const DEFAULT_LEAGUE_ID = "482651";

export async function getHallOfFame(
  leagueId = DEFAULT_LEAGUE_ID
): Promise<ManagerCareerStats[]> {
  try {
    const res = await fetch(`${SERVICE_URL}/api/leagues/${leagueId}/hall-of-fame`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return [];
    const data = await res.json();
    return data.leaderboard || [];
  } catch (error) {
    console.warn("Failed to fetch Hall of Fame from Service:", error);
    return [];
  }
}

export async function getRecords(
  leagueId = DEFAULT_LEAGUE_ID,
  type?: string
): Promise<LeagueRecordsResponse | null> {
  try {
    const url = `${SERVICE_URL}/api/leagues/${leagueId}/records${
      type ? `?type=${type}` : ""
    }`;
    const res = await fetch(url, { next: { revalidate: 3600 } });
    if (!res.ok) return null;
    return await res.json();
  } catch (error) {
    console.warn("Failed to fetch records from Service:", error);
    return null;
  }
}

export async function getRivalries(
  leagueId = DEFAULT_LEAGUE_ID,
  m1?: string,
  m2?: string
): Promise<HeadToHeadRecord[]> {
  try {
    const query = new URLSearchParams();
    if (m1) query.set("m1", m1);
    if (m2) query.set("m2", m2);
    const queryString = query.toString() ? `?${query.toString()}` : "";
    const res = await fetch(
      `${SERVICE_URL}/api/leagues/${leagueId}/rivalries${queryString}`,
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) return [];
    const data = await res.json();
    return data.rivalries || [];
  } catch (error) {
    console.warn("Failed to fetch rivalries from Service:", error);
    return [];
  }
}

export async function getSeasons(
  leagueId = DEFAULT_LEAGUE_ID
): Promise<SeasonHistoryItem[]> {
  try {
    const res = await fetch(`${SERVICE_URL}/api/leagues/${leagueId}/seasons`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return [];
    const data = await res.json();
    return data.seasons || [];
  } catch (error) {
    console.warn("Failed to fetch seasons from Service:", error);
    return [];
  }
}

export async function getSeasonMatchups(
  season: string | number,
  leagueId = DEFAULT_LEAGUE_ID,
  week?: number,
  playoffs?: boolean
): Promise<MatchupItem[]> {
  try {
    const query = new URLSearchParams();
    if (week !== undefined) query.set("week", String(week));
    if (playoffs !== undefined) query.set("playoffs", String(playoffs));
    const queryString = query.toString() ? `?${query.toString()}` : "";
    const res = await fetch(
      `${SERVICE_URL}/api/leagues/${leagueId}/seasons/${season}/matchups${queryString}`,
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) return [];
    const data = await res.json();
    return data.matchups || [];
  } catch (error) {
    console.warn(`Failed to fetch matchups for season ${season}:`, error);
    return [];
  }
}
