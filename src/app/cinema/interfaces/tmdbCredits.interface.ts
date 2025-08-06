export interface TMDBCreditsResponse {
  id: number;
  cast: TMDBCastMember[];
  crew: any[];
}

export interface TMDBCastMember {
  id: number;
  name: string;
  character: string;
  profile_path: string | null;
  order: number;
}
