<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Http\Resources\HealthResource;
use App\Services\HealthService;

final class HealthController extends Controller
{
    public function __construct(
        private readonly HealthService $healthService,
    ) {}

    public function __invoke(): HealthResource
    {
        return new HealthResource($this->healthService->getStatus());
    }
}
