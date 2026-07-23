<?php

declare(strict_types=1);

namespace App\Services;

final class HealthService
{
    /**
     * @return array{status: string, framework: string, version: string}
     */
    public function getStatus(): array
    {
        return [
            'status' => 'ok',
            'framework' => 'Laravel',
            'version' => '12',
        ];
    }
}
