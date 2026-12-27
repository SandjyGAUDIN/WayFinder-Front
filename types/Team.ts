import type { ApiResourceBase } from "./Api";

export type TeamRole = "participant" | "creator";

export type TeamFilter = "all" | "leader" | "member";

export type CreatorTeam = ApiResourceBase & {
  id: number;
  name: string;
  role: string;
  leader: string;
  users: string[];
  treasurehunts: string[];
};

export interface TeamLeader {
  "@id": string;
  id: number;
  username: string;
}

export interface TeamMember {
  "@id": string;
  id: number;
  username: string;
}

export type Team = ApiResourceBase & {
  hasBanner: boolean;
  id: number;
  name: string;
  role: TeamRole;
  leader: string | TeamLeader;
  users: TeamMember[];
  treasureHunts: string[];
};

export interface TeamsCollection {
  totalItems: number;
  member: Team[];
  view?: {
    "@id": string;
    first?: string;
    last?: string;
    previous?: string;
    next?: string;
  };
}

export interface UserSuggestion {
  id: number;
  username: string;
}

export interface UserSuggestionsCollection {
  member: UserSuggestion[];
}
