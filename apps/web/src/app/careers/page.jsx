import Link from "next/link";
import { SectionTitle } from "../../components/SectionTitle";
import { publicServerApi } from "../../lib/server-api";

export const revalidate = 60;

export default async function CareersPage() {
  let jobs = [];

  try {
    jobs = await publicServerApi.jobs();
  } catch {
    jobs = [];
  }

  const formatPostedAt = (value) =>
    new Intl.DateTimeFormat("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    }).format(new Date(value));

  return (
    <main className="section-gap">
      <div className="container-shell">
        <SectionTitle
          eyebrow="Careers"
          title="Build the operating system for electric mobility."
          description="Open roles are managed from the admin panel and surfaced here automatically. Open any role to read the full description and submit your application."
        />
        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          {jobs.length ? (
            jobs.map((job) => (
              <article key={job.id} className="card-surface flex h-full flex-col p-6">
                <h3 className="text-xl font-semibold">{job.title}</h3>
                <p className="mt-2 text-sm text-black/55">
                  {job.department} | {job.location} | {job.employment_type}
                </p>
                <p className="mt-2 text-xs uppercase tracking-[0.18em] text-black/45">
                  Posted on {formatPostedAt(job.created_at)}
                </p>
                <p className="mt-4 flex-1 text-sm text-black/65">
                  {job.description.length > 220 ? `${job.description.slice(0, 220)}...` : job.description}
                </p>
                <div className="mt-6">
                  <Link href={`/careers/${job.id}`} className="btn-primary inline-flex">
                    View Role & Apply
                  </Link>
                </div>
              </article>
            ))
          ) : (
            <div className="card-surface p-6 text-sm text-black/60">Job postings will appear here once published.</div>
          )}
        </div>
      </div>
    </main>
  );
}
