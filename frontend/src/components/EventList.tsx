import type { Event } from '@/types/Event';
import { formatEventDate } from '@/utils/date';

interface EventListProps {
  events: Event[];
}

export function EventList({ events }: EventListProps) {
  if (events.length === 0) {
    return <p className="empty-state">No events have been created yet.</p>;
  }

  return (
    <ul className="event-list">
      {events.map((event) => (
        <li className="event-card" key={event.id}>
          <div>
            <h3>{event.name}</h3>
            <time dateTime={event.starts_at}>
              {formatEventDate(event.starts_at)}
            </time>
          </div>
          <span className="status-badge" data-status={event.status}>
            {event.status}
          </span>
        </li>
      ))}
    </ul>
  );
}
