export const EVENT_STATUSES = ['draft', 'published', 'cancelled'] as const;

export type EventStatus = (typeof EVENT_STATUSES)[number];

export interface Event {
  id: number;
  name: string;
  starts_at: string;
  status: EventStatus;
  created_at: string;
  updated_at: string;
}

export interface CreateEventInput {
  name: string;
  starts_at: string;
  status: EventStatus;
}

export type EventValidationErrors = Partial<
  Record<keyof CreateEventInput, string[]>
>;

export interface LaravelValidationErrorResponse {
  message: string;
  errors: EventValidationErrors;
}
