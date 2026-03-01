<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\PokeApiService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use OpenApi\Attributes as OA;

#[OA\Info(
    version: '1.0.0',
    description: 'A proxy API for PokéAPI (pokeapi.co) with 7-day response caching.',
    title: 'Pokédex API',
    contact: new OA\Contact(email: 'admin@pokedex.local'),
    license: new OA\License(name: 'MIT'),
)]
#[OA\Server(url: '/api/v1', description: 'API v1')]
class PokemonController extends Controller
{
    public function __construct(private readonly PokeApiService $pokeApi) {}

    #[OA\Get(
        path: '/pokemon',
        summary: 'List Pokémon',
        description: 'Returns a paginated list of Pokémon with sprites, types, and stats.',
        tags: ['Pokémon'],
        parameters: [
            new OA\Parameter(
                name: 'limit',
                in: 'query',
                description: 'Number of results per page (max 100)',
                required: false,
                schema: new OA\Schema(type: 'integer', default: 20, minimum: 1, maximum: 100),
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
                        new OA\Property(property: 'count', type: 'integer', example: 1302),
                        new OA\Property(property: 'next', type: 'string', nullable: true),
                        new OA\Property(property: 'previous', type: 'string', nullable: true),
                        new OA\Property(
                            property: 'results',
                            type: 'array',
                            items: new OA\Items(ref: '#/components/schemas/PokemonSummary'),
                        ),
                    ],
                ),
            ),
            new OA\Response(response: 422, description: 'Validation error'),
            new OA\Response(response: 502, description: 'Upstream PokeAPI error'),
        ],
    )]
    public function index(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'limit'  => 'integer|min:1|max:100',
            'offset' => 'integer|min:0',
        ]);

        $limit  = (int) ($validated['limit'] ?? 20);
        $offset = (int) ($validated['offset'] ?? 0);

        $data = $this->pokeApi->getPokemonList($limit, $offset);

        $data['next']     = $this->rewriteUrl($data['next'] ?? null, 'pokemon');
        $data['previous'] = $this->rewriteUrl($data['previous'] ?? null, 'pokemon');

        return response()->json($data);
    }

    #[OA\Get(
        path: '/pokemon/{id}',
        summary: 'Get a Pokémon',
        description: 'Returns detailed information about a single Pokémon by its ID or name.',
        tags: ['Pokémon'],
        parameters: [
            new OA\Parameter(
                name: 'id',
                in: 'path',
                description: 'Pokémon ID (number) or name (string)',
                required: true,
                schema: new OA\Schema(type: 'string', example: 'charizard'),
            ),
        ],
        responses: [
            new OA\Response(
                response: 200,
                description: 'Successful response',
                content: new OA\JsonContent(ref: '#/components/schemas/PokemonDetail'),
            ),
            new OA\Response(response: 404, description: 'Pokémon not found'),
            new OA\Response(response: 502, description: 'Upstream PokeAPI error'),
        ],
    )]
    public function show(string $id): JsonResponse
    {
        $data = $this->pokeApi->getPokemon(strtolower($id));
        return response()->json($data);
    }

    private function rewriteUrl(?string $url, string $resource): ?string
    {
        if ($url === null) {
            return null;
        }

        parse_str(parse_url($url, PHP_URL_QUERY), $params);

        return url("/api/v1/{$resource}?limit={$params['limit']}&offset={$params['offset']}");
    }
}
