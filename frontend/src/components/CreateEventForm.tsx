import { useState, type FormEvent } from 'react';

import { getEventValidationErrors } from '@/api/events';
import { useCreateEvent } from '@/hooks/useCreateEvent';
import {
  EVENT_STATUSES,
  type CreateEventInput,
  type EventStatus,
} from '@/types/Event';

const initialValues: CreateEventInput = {
  name: '',
  starts_at: '',
  status: 'draft',
};

interface FieldErrorsProps {
  id: string;
  messages?: string[];
}

function FieldErrors({ id, messages }: FieldErrorsProps) {
  if (!messages?.length) {
    return null;
  }

  return (
    <ul className="field-errors" id={id}>
      {messages.map((message) => (
        <li key={message}>{message}</li>
      ))}
    </ul>
  );
}

export function CreateEventForm() {
  const [values, setValues] = useState<CreateEventInput>(initialValues);
  const createEventMutation = useCreateEvent();
  const validationErrors = getEventValidationErrors(createEventMutation.error);

  function updateField<Key extends keyof CreateEventInput>(
    field: Key,
    value: CreateEventInput[Key],
  ): void {
    createEventMutation.reset();
    setValues((currentValues) => ({
      ...currentValues,
      [field]: value,
    }));
  }

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ): Promise<void> {
    event.preventDefault();

    const parsedStartDate = new Date(values.starts_at);
    const startsAt = Number.isNaN(parsedStartDate.getTime())
      ? values.starts_at
      : parsedStartDate.toISOString();

    try {
      await createEventMutation.mutateAsync({
        ...values,
        starts_at: startsAt,
      });
      setValues(initialValues);
    } catch {
      // TanStack Query exposes the API error through the mutation state.
    }
  }

  return (
    <form className="event-form" noValidate onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="event-name">Name</label>
        <input
          aria-describedby="event-name-errors"
          aria-invalid={Boolean(validationErrors?.name)}
          disabled={createEventMutation.isPending}
          id="event-name"
          maxLength={255}
          name="name"
          onChange={(event) => updateField('name', event.target.value)}
          type="text"
          value={values.name}
        />
        <FieldErrors id="event-name-errors" messages={validationErrors?.name} />
      </div>

      <div className="field">
        <label htmlFor="event-starts-at">Starts at</label>
        <input
          aria-describedby="event-starts-at-errors"
          aria-invalid={Boolean(validationErrors?.starts_at)}
          disabled={createEventMutation.isPending}
          id="event-starts-at"
          name="starts_at"
          onChange={(event) => updateField('starts_at', event.target.value)}
          type="datetime-local"
          value={values.starts_at}
        />
        <FieldErrors
          id="event-starts-at-errors"
          messages={validationErrors?.starts_at}
        />
      </div>

      <div className="field">
        <label htmlFor="event-status">Status</label>
        <select
          aria-describedby="event-status-errors"
          aria-invalid={Boolean(validationErrors?.status)}
          disabled={createEventMutation.isPending}
          id="event-status"
          name="status"
          onChange={(event) =>
            updateField('status', event.target.value as EventStatus)
          }
          value={values.status}
        >
          {EVENT_STATUSES.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
        <FieldErrors
          id="event-status-errors"
          messages={validationErrors?.status}
        />
      </div>

      {createEventMutation.isError && validationErrors === null ? (
        <p className="api-error" role="alert">
          Unable to create the event. Please try again.
        </p>
      ) : null}

      <button disabled={createEventMutation.isPending} type="submit">
        {createEventMutation.isPending ? 'Creating...' : 'Create event'}
      </button>
    </form>
  );
}
