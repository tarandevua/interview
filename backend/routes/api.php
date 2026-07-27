<?php

declare(strict_types=1);

use App\Http\Controllers\Api\EventController;
use App\Http\Controllers\HealthController;
use Illuminate\Support\Facades\Route;

Route::get('/health', HealthController::class)->name('health');

Route::apiResource('events', EventController::class)
    ->only(['index', 'store', 'show']);
