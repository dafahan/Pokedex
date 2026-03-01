<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\PokeApiService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use OpenApi\Attributes as OA;

#[OA\Schema(
    schema: 'PokemonType',
    properties: [
        new OA\Property(property: 'slot', type: 'integer', example: 1),
        new OA\Property(property: 'name', type: 'string', example: 'fire'),
        new OA\Property(property: 'url', type: 'string', example: 'https://pokeapi.co/api/v2/type/10/'),
    ],
)]
#[OA\Schema(
    schema: 'PokemonStat',
    properties: [
        new OA\Property(property: 'base_stat', type: 'integer', example: 78),
        new OA\Property(property: 'effort', type: 'integer', example: 0),
        new OA\Property(property: 'name', type: 'string', example: 'hp'),
    ],
)]
#[OA\Schema(
    schema: 'PokemonAbility',
    properties: [
        new OA\Property(property: 'slot', type: 'integer', example: 1),
        new OA\Property(property: 'is_hidden', type: 'boolean', example: false),
        new OA\Property(property: 'name', type: 'string', example: 'blaze'),
        new OA\Property(property: 'url', type: 'string', example: 'https://pokeapi.co/api/v2/ability/66/'),
    ],
)]
#[OA\Schema(
    schema: 'PokemonSprites',
    properties: [
        new OA\Property(property: 'front_default', type: 'string', nullable: true),
        new OA\Property(property: 'front_shiny', type: 'string', nullable: true),
        new OA\Property(property: 'official_artwork', type: 'string', nullable: true),
        new OA\Property(property: 'official_artwork_shiny', type: 'string', nullable: true),
    ],
)]
#[OA\Schema(
    schema: 'PokemonSummary',
    properties: [
        new OA\Property(property: 'id', type: 'integer', example: 6),
        new OA\Property(property: 'name', type: 'string', example: 'charizard'),
        new OA\Property(property: 'height', type: 'integer', example: 17),
        new OA\Property(property: 'weight', type: 'integer', example: 905),
        new OA\Property(property: 'sprites', ref: '#/components/schemas/PokemonSprites'),
        new OA\Property(
            property: 'types',
            type: 'array',
            items: new OA\Items(ref: '#/components/schemas/PokemonType'),
        ),
    ],
)]
#[OA\Schema(
    schema: 'PokemonDetail',
    allOf: [
        new OA\Schema(ref: '#/components/schemas/PokemonSummary'),
        new OA\Schema(properties: [
            new OA\Property(property: 'base_experience', type: 'integer', example: 240),
            new OA\Property(property: 'order', type: 'integer', example: 7),
            new OA\Property(property: 'moves_count', type: 'integer', example: 96),
            new OA\Property(
                property: 'stats',
                type: 'array',
                items: new OA\Items(ref: '#/components/schemas/PokemonStat'),
            ),
            new OA\Property(
                property: 'abilities',
                type: 'array',
                items: new OA\Items(ref: '#/components/schemas/PokemonAbility'),
            ),
        ]),
    ],
)]
class TypeController extends Controller
{
    public function __construct(private readonly PokeApiService $pokeApi) {}

    #[OA\Get(
        path: '/types',
        summary: 'List Pokémon types',
        description: 'Returns all Pokémon types.',
        tags: ['Types'],
        parameters: [
            new OA\Parameter(
                name: 'limit',
                in: 'query',
                description: 'Number of results per page (max 100)',
                required: false,
                schema: new OA\Schema(type: 'integer', default: 50, minimum: 1, maximum: 100),
            ),
            new OA\Parameter(
                name: 'offset',
                in: 'query',
                description: 'Number of results to skip',
                required: false,
                schema: new OA\Schema(type: 'integer', default: 0, minimum: 0),
            ),
        ],
        responses: [
            new OA\Response(
                response: 200,
                description: 'Successful response',
                content: new OA\JsonContent(
                    properties: [
                        new OA\Property(property: 'count', type: 'integer', example: 20),
                        new OA\Property(property: 'next', type: 'string', nullable: true),
                        new OA\Property(property: 'previous', type: 'string', nullable: true),
                        new OA\Property(
                            property: 'results',
                            type: 'array',
                            items: new OA\Items(
                                properties: [
                                    new OA\Property(property: 'name', type: 'string', example: 'fire'),
                                    new OA\Property(property: 'url', type: 'string', example: 'https://pokeapi.co/api/v2/type/10/'),
                                ],
                            ),
                        ),
                    ],
                ),
            ),
            new OA\Response(response: 502, description: 'Upstream PokeAPI error'),
        ],
    )]
    public function index(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'limit'  => 'integer|min:1|max:100',
            'offset' => 'integer|min:0',
        ]);

        $limit  = (int) ($validated['limit'] ?? 50);
        $offset = (int) ($validated['offset'] ?? 0);

        $data = $this->pokeApi->getTypeList($limit, $offset);
        return response()->json($data);
    }

    #[OA\Get(
        path: '/types/{id}',
        summary: 'Get a Pokémon type',
        description: 'Returns detailed information about a Pokémon type, including damage relations.',
        tags: ['Types'],
        parameters: [
            new OA\Parameter(
                name: 'id',
                in: 'path',
                description: 'Type ID (number) or name (string)',
                required: true,
                schema: new OA\Schema(type: 'string', example: 'fire'),
            ),
        ],
        responses: [
            new OA\Response(
                response: 200,
                description: 'Successful response',
                content: new OA\JsonContent(
                    properties: [
                        new OA\Property(property: 'id', type: 'integer', example: 10),
                        new OA\Property(property: 'name', type: 'string', example: 'fire'),
                        new OA\Property(property: 'damage_relations', type: 'object', description: 'Damage multiplier relationships with other types'),
                        new OA\Property(
                            property: 'pokemon',
                            type: 'array',
                            description: 'Pokémon that have this type',
                            items: new OA\Items(type: 'object'),
                        ),
                    ],
                ),
            ),
            new OA\Response(response: 404, description: 'Type not found'),
            new OA\Response(response: 502, description: 'Upstream PokeAPI error'),
        ],
    )]
    public function show(string $id): JsonResponse
    {
        $data = $this->pokeApi->getType(strtolower($id));
        return response()->json($data);
    }
}
