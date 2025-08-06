export interface TMDBVideosResponse {
  id: number;
  results: TMDBVideo[];
}

export interface TMDBVideo {
  id: string;
  key: string; // YouTube ID
  name: string;
  site: string; // Ej: "YouTube"
  type: string; // Ej: "Trailer"
}
