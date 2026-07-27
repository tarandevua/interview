import { isAxiosError } from 'axios';

import { apiClient } from '@/api/client';
import type {
  CreateEventInput,
  Event,
  EventValidationErrors,
  LaravelValidationErrorResponse,
} from '@/types/Event';

export const eventsQueryKey = ['events'] as const;

export async function getEvents(): Promise<Event[]> {
  const response = await apiClient.get<Event[]>('/api/events');

  return response.data;
}

export async function createEvent(input: CreateEventInput): Promise<Event> {
  const response = await apiClient.post<Event>('/api/events', input);

  return response.data;
}

export function getEventValidationErrors(
  error: unknown,
): EventValidationErrors | null {
  if (
    !isAxiosError<LaravelValidationErrorResponse>(error) ||
    error.response?.status !== 422
  ) {
    return null;
  }

  return error.response.data.errors;
}
