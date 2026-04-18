import { SectionTitle } from "../../components/SectionTitle";
import { publicServerApi } from "../../lib/server-api";

export const revalidate = 60;

export default async function EventsPage() {
  let events = [];

  try {
    events = await publicServerApi.events();
  } catch {
    events = [];
  }

  return (
    <main className="section-gap">
      <div className="container-shell">
        <SectionTitle
          eyebrow="Events"
          title="Track upcoming launches, showcases, and community activations."
          description="Upcoming and past events are managed from the admin panel."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {events.length ? (
            events.map((event) => (
              <article key={event.id} className="card-surface p-8">
                <p className="text-sm uppercase tracking-[0.3em] text-brand-600">{event.status}</p>
                <h3 className="mt-3 text-2xl font-semibold">{event.title}</h3>
                <p className="mt-4 text-sm text-black/65">{event.description}</p>
                <p className="mt-6 text-sm text-black/55">
                  {event.venue}, {event.city}
                </p>
                <p className="text-sm font-semibold">{event.event_date}</p>
              </article>
            ))
          ) : (
            <div className="card-surface p-8 text-sm text-black/60">No events published yet.</div>
          )}
        </div>
      </div>
    </main>
  );
}
