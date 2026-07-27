import { CreateEventForm } from '@/components/CreateEventForm';
import { EventList } from '@/components/EventList';
import { useEvents } from '@/hooks/useEvents';

export function Home() {
  const eventsQuery = useEvents();

  return (
    <main className="app-shell">
      <header className="page-header">
        <p className="eyebrow">Event management</p>
        <h1>Events</h1>
        <p>Create an event and keep track of its publishing status.</p>
      </header>

      <div className="content-grid">
        <section className="panel" aria-labelledby="create-event-heading">
          <h2 id="create-event-heading">Create an event</h2>
          <CreateEventForm />
        </section>

        <section className="panel" aria-labelledby="event-list-heading">
          <div className="section-heading">
            <h2 id="event-list-heading">All events</h2>
            {eventsQuery.data ? (
              <span className="event-count">{eventsQuery.data.length}</span>
            ) : null}
          </div>

          {eventsQuery.isPending ? (
            <p className="feedback" role="status">
              Loading events...
            </p>
          ) : eventsQuery.isError ? (
            <p className="api-error" role="alert">
              Unable to load events. Please try again.
            </p>
          ) : (
            <EventList events={eventsQuery.data} />
          )}
        </section>
      </div>
    </main>
  );
}
