<?php

namespace App\Services;

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;

class PokeApiService
{
    private const BASE_URL = 'https://pokeapi.co/api/v2';
    private const CACHE_TTL = 60 * 60 * 24 * 7; // 7 days

    public function getPokemonList(int $limit = 20, int $offset = 0): array
    {
        $key = "pokeapi.pokemon.list.{$limit}.{$offset}";

        return Cache::remember($key, self::CACHE_TTL, function () use ($limit, $offset) {
            $response = Http::get(self::BASE_URL . '/pokemon', [
                'limit'  => $limit,
                'offset' => $offset,
            ]);

            $response->throw();
            $list = $response->json();

            // Fetch each Pokemon detail in parallel
            $details = Http::pool(fn ($pool) => array_map(
                fn ($item) => $pool->get($item['url']),
                $list['results']
            ));

            $list['results'] = array_map(function ($detail, $item) {
                if ($detail->failed()) {
                    return ['name' => $item['name'], 'url' => $item['url']];
                }
                return $this->formatPokemon($detail->json());
            }, $details, $list['results']);

            return $list;
        });
    }

    public function getPokemon(string $idOrName): array
    {
        $key = "pokeapi.pokemon.{$idOrName}";

        return Cache::remember($key, self::CACHE_TTL, function () use ($idOrName) {
            [$pokemonRes, $speciesRes] = Http::pool(fn ($pool) => [
                $pool->get(self::BASE_URL . "/pokemon/{$idOrName}"),
                $pool->get(self::BASE_URL . "/pokemon-species/{$idOrName}"),
            ]);

            $pokemonRes->throw();
            $data = $this->formatPokemon($pokemonRes->json());

            if (!$speciesRes->failed()) {
                $species    = $speciesRes->json();
                $flavorText = collect($species['flavor_text_entries'] ?? [])
                    ->firstWhere('language.name', 'en')['flavor_text'] ?? '';
                $data['description'] = str_replace(["\n", "\f", "\r"], ' ', $flavorText);
                $data['category']    = collect($species['genera'] ?? [])
                    ->firstWhere('language.name', 'en')['genus'] ?? '';
            }

            return $data;
        });
    }

    public function getTypeList(int $limit = 50, int $offset = 0): array
    {
        $key = "pokeapi.types.list.{$limit}.{$offset}";

        return Cache::remember($key, self::CACHE_TTL, function () use ($limit, $offset) {
            $response = Http::get(self::BASE_URL . '/type', [
                'limit'  => $limit,
                'offset' => $offset,
            ]);

            $response->throw();
            return $response->json();
        });
    }

    public function getType(string $idOrName): array
    {
        $key = "pokeapi.type.{$idOrName}";

        return Cache::remember($key, self::CACHE_TTL, function () use ($idOrName) {
            $response = Http::get(self::BASE_URL . "/type/{$idOrName}");
            $response->throw();

            return $response->json();
        });
    }

    private function formatPokemon(array $data): array
    {
        return [
            'id'               => $data['id'],
            'name'             => $data['name'],
            'base_experience'  => $data['base_experience'],
            'height'           => $data['height'],
            'weight'           => $data['weight'],
            'order'            => $data['order'],
            'sprites'          => [
                'front_default'      => $data['sprites']['front_default'] ?? null,
                'front_shiny'        => $data['sprites']['front_shiny'] ?? null,
                'official_artwork'   => $data['sprites']['other']['official-artwork']['front_default'] ?? null,
                'official_artwork_shiny' => $data['sprites']['other']['official-artwork']['front_shiny'] ?? null,
            ],
            'types'  => array_map(fn ($t) => [
                'slot' => $t['slot'],
                'name' => $t['type']['name'],
                'url'  => $t['type']['url'],
            ], $data['types']),
            'stats'  => array_map(fn ($s) => [
                'base_stat' => $s['base_stat'],
                'effort'    => $s['effort'],
                'name'      => $s['stat']['name'],
            ], $data['stats']),
            'abilities' => array_map(fn ($a) => [
                'slot'       => $a['slot'],
                'is_hidden'  => $a['is_hidden'],
                'name'       => $a['ability']['name'],
                'url'        => $a['ability']['url'],
            ], $data['abilities']),
            'moves_count' => count($data['moves']),
        ];
    }
}
