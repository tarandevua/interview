<?php

declare(strict_types=1);

namespace App\Models;

use App\Enums\EventStatus;
use Illuminate\Database\Eloquent\Model;

final class Event extends Model
{
    /**
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'starts_at',
        'status',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'starts_at' => 'immutable_datetime',
            'status' => EventStatus::class,
        ];
    }
}
