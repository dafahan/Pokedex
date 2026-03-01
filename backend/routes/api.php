<?php

use App\Http\Controllers\Api\PokemonController;
use App\Http\Controllers\Api\TypeController;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->group(function () {
    Route::get('/pokemon', [PokemonController::class, 'index']);
    Route::get('/pokemon/{id}', [PokemonController::class, 'show']);

    Route::get('/types', [TypeController::class, 'index']);
    Route::get('/types/{id}', [TypeController::class, 'show']);
});
