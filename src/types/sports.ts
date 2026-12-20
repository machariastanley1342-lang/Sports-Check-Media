export type SportCategory =
  | 'All'
  | 'Football'
  | 'Basketball'
  | 'Tennis'
  | 'Formula 1'
  | 'Athletics';

export type NavSection = 'scores' | 'highlights' | 'stories' | 'standings' | 'saved';

export interface VideoLink {
  label: string;
  platform: string;
  url: string;
}

export interface HighlightChapter {
  timeLabel: string;
  progressPercent: number;
  title: string;
  detail: string;
}

export interface HighlightVideo {
  id: string;
  sport: Exclude<SportCategory, 'All'>;
  competition: string;
  title: string;
  matchup: string;
  scoreline: string;
  duration: string;
  durationSeconds: number;
  publishedAt: string;
  views: string;
  thumbnail: string;
  thumbnailAlt: string;
  summary: string;
  relatedMatchId?: string;
  chapters: HighlightChapter[];
  externalLinks: VideoLink[];
}

export interface MatchEvent {
  minute: string;
  team: 'home' | 'away';
  player: string;
  detail: string;
  type: 'goal' | 'card' | 'score' | 'highlight' | 'pit';
}

export interface MatchStat {
  label: string;
  homeValue: string;
  awayValue: string;
  homePercent: number;
}

export interface MatchItem {
  id: string;
  sport: Exclude<SportCategory, 'All'>;
  competition: string;
  status: 'LIVE' | 'FINAL' | 'UPCOMING';
  clock: string;
  homeTeam: string;
  homeCode: string;
  homeScore: string;
  awayTeam: string;
  awayCode: string;
  awayScore: string;
  venue: string;
  city: string;
  summary: string;
  stats: MatchStat[];
  events: MatchEvent[];
  broadcast: string;
  videoLinks?: VideoLink[];
}

export interface ArticleStat {
  label: string;
  value: string;
}

export interface ArticleItem {
  id: string;
  sport: Exclude<SportCategory, 'All'>;
  kicker: string;
  title: string;
  deck: string;
  author: string;
  authorRole: string;
  publishedAt: string;
  readTime: string;
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
  featured?: boolean;
  paragraphs: string[];
  pullQuote?: {
    text: string;
    attribution: string;
  };
  keyStats?: ArticleStat[];
}

export interface FootballStandingRow {
  pos: number;
  team: string;
  code: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  gd: number;
  points: number;
  form: string;
}

export interface BasketballStandingRow {
  pos: number;
  team: string;
  code: string;
  conference: 'East' | 'West';
  won: number;
  lost: number;
  pct: number;
  diff: string;
  streak: string;
}

export interface F1StandingRow {
  pos: number;
  driver: string;
  team: string;
  wins: number;
  podiums: number;
  points: number;
  gap: string;
}

export interface ScheduleFixture {
  id: string;
  sport: Exclude<SportCategory, 'All'>;
  competition: string;
  dayGroup: 'Today' | 'Tomorrow' | 'This Week';
  dateLabel: string;
  kickoff: string;
  home: string;
  away: string;
  venue: string;
  broadcast: string;
  round: string;
}
