<?php

declare(strict_types=1);

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

final class HealthResource extends JsonResource
{
    /**
     * @return array{status: string, framework: string, version: string}
     */
    public function toArray(Request $request): array
    {
        return [
            'status' => $this->resource['status'],
            'framework' => $this->resource['framework'],
            'version' => $this->resource['version'],
        ];
    }
}
