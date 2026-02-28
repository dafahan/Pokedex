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

export interface CarouselSlide {
  id: number;
  image: string;
  badge: string;
  badgeClassName: string;
  shadowClassName: string;
  title: string;
  description: string;
}
