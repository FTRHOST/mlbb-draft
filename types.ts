
export enum TeamSide {
  LEFT = 'LEFT',
  RIGHT = 'RIGHT'
}

export enum Phase {
  BANS_1 = 'BANS_1', // 3 bans each
  PICKS_1 = 'PICKS_1', // 3 picks each
  BANS_2 = 'BANS_2', // 2 bans each
  PICKS_2 = 'PICKS_2', // 2 picks each
  COMPLETED = 'COMPLETED'
}

export interface Hero {
  id: string;
  name: string;
  image: string;
  winrate: string;
  pickCount: string;
  role: string[];
}

export interface Player {
  id: string;
  name: string;
  role: string;
}

export interface Team {
  name: string;
  logo: string;
  coach: string;
  players: Player[];
  side: TeamSide;
}

export interface DraftState {
  currentSide: TeamSide;
  phase: Phase;
  leftBans: (Hero | null)[];
  rightBans: (Hero | null)[];
  leftPicks: (Hero | null)[];
  rightPicks: (Hero | null)[];
  timer: number;
  turnIndex: number; // To track exact sequence
}

export interface Sponsor {
  id: string;
  name: string;
  logo: string;
  isPrimary?: boolean;
}
