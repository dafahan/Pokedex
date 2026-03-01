export interface PokemonType {
  label: string;
  className: string;
}

export interface Pokemon {
  id: string;
  name: string;
  glowColor: string;
  types: PokemonType[];
  img: string;
  imgAlt: string;
}

export interface Stat {
  label: string;
  value: number;
  barColor: string;
}

export interface EvolutionStage {
  id: string;
  name: string;
  img: string;
  levelRequired?: number;
  isCurrent?: boolean;
}

export interface CarouselSlide {
  id: number;
  image: string;
  badge: string;
  badgeClassName: string;
  shadowClassName: string;
  title: string;
  description: string;
}
