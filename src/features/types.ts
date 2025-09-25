export type TEpisode = {
  id: number;
  name: string;
  air_date: string;
  episode: string;
  characters: string[];
  url: string;
  created: string;
};

export type TCharacter = {
  id: number;
  name: string;
  status: string;
  species: string;
  type: string;
  gender: string;
  origin: TOrigin;
  location: TCharacterLocaton;
  episodes: TEpisode[];
  image: string;
  episode: string[];
  url: string;
  created: string;
};

export type TOrigin = {
  name: string;
  url: string;
};

export type TCharacterLocaton = {
  name: string;
  url: string;
};

export type TLocation = {
  info: TLocationInfo;
  results: TLocationResult[];
};

export type TLocationInfo = {
  count: number;
  pages: number;
  next: string;
  prev: string;
};

export type TLocationResult = {
  id: number;
  name: string;
  type: string;
  dimension: string;
  residents: string[];
  url: string;
  created: string;
};
