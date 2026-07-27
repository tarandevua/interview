<?php

declare(strict_types=1);

namespace Tests\Feature\Api;

use App\Models\Event;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

final class EventControllerTest extends TestCase
{
    use RefreshDatabase;

    public function test_event_list_returns_successfully(): void
    {
        Event::query()->create($this->validPayload());

        $this->getJson('/api/events')
            ->assertOk()
            ->assertJsonCount(1)
            ->assertJsonPath('0.name', 'Technical Interview')
            ->assertJsonPath('0.status', 'draft');
    }

    public function test_event_can_be_created(): void
    {
        $this->postJson('/api/events', $this->validPayload())
            ->assertCreated()
            ->assertJsonPath('name', 'Technical Interview')
            ->assertJsonPath('status', 'draft');

        $this->assertDatabaseHas('events', [
            'name' => 'Technical Interview',
            'status' => 'draft',
        ]);
    }

    public function test_invalid_input_returns_422(): void
    {
        $validPayload = $this->validPayload();
        $invalidPayloads = [
            ['payload' => [...$validPayload, 'name' => null], 'field' => 'name'],
            ['payload' => [...$validPayload, 'name' => 123], 'field' => 'name'],
            ['payload' => [...$validPayload, 'name' => str_repeat('a', 256)], 'field' => 'name'],
            ['payload' => [...$validPayload, 'starts_at' => null], 'field' => 'starts_at'],
            ['payload' => [...$validPayload, 'starts_at' => 'not-a-date'], 'field' => 'starts_at'],
            ['payload' => [...$validPayload, 'status' => null], 'field' => 'status'],
        ];

        foreach ($invalidPayloads as $invalidPayload) {
            $this->postJson('/api/events', $invalidPayload['payload'])
                ->assertUnprocessable()
                ->assertJsonValidationErrors($invalidPayload['field']);
        }
    }

    public function test_unknown_status_is_rejected(): void
    {
        $this->postJson('/api/events', [
            ...$this->validPayload(),
            'status' => 'unknown',
        ])
            ->assertUnprocessable()
            ->assertJsonValidationErrors('status');
    }

    public function test_single_event_can_be_retrieved(): void
    {
        $event = Event::query()->create($this->validPayload());

        $this->getJson("/api/events/{$event->getKey()}")
            ->assertOk()
            ->assertJsonPath('id', $event->getKey())
            ->assertJsonPath('name', 'Technical Interview')
            ->assertJsonPath('status', 'draft');
    }

    public function test_missing_event_returns_404(): void
    {
        $this->getJson('/api/events/999999')
            ->assertNotFound();
    }

    /**
     * @return array{name: string, starts_at: string, status: string}
     */
    private function validPayload(): array
    {
        return [
            'name' => 'Technical Interview',
            'starts_at' => '2026-08-15T18:30:00+00:00',
            'status' => 'draft',
        ];
    }
}
