import Link from "next/link";
import { JobApplicationForm } from "../../../components/JobApplicationForm";
import { SectionTitle } from "../../../components/SectionTitle";
import { publicServerApi } from "../../../lib/server-api";

export const revalidate = 60;

export default async function CareerDetailsPage({ params }) {
  let job = null;

  try {
    job = await publicServerApi.jobDetails(params.id);
  } catch {
    job = null;
  }

  const formatPostedAt = (value) =>
    new Intl.DateTimeFormat("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    }).format(new Date(value));

  if (!job) {
    return (
      <main className="section-gap">
        <div className="container-shell space-y-4">
          <p className="text-sm text-red-600">Job posting not found.</p>
          <Link href="/careers" className="btn-secondary inline-flex">
            Back to Careers
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="section-gap">
      <div className="container-shell space-y-8">
        <Link href="/careers" className="text-sm font-medium text-brand-700 underline-offset-4 hover:underline">
          Back to all job postings
        </Link>
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <SectionTitle
              eyebrow="Open Role"
              title={job.title}
              description="Review the role details below and apply directly from this page."
            />
            <div className="card-surface p-8">
              <div className="flex flex-wrap gap-3 text-sm text-black/60">
                <span>{job.department}</span>
                <span>|</span>
                <span>{job.location}</span>
                <span>|</span>
                <span>{job.employment_type}</span>
              </div>
              <p className="mt-3 text-xs uppercase tracking-[0.18em] text-black/45">
                Posted on {formatPostedAt(job.created_at)}
              </p>
              <div className="mt-6 space-y-4 text-sm leading-7 text-black/70">
                {job.description.split("\n").map((paragraph, index) => (
                  <p key={`${job.id}-${index}`}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
          <JobApplicationForm jobId={job.id} jobTitle={job.title} />
        </div>
      </div>
    </main>
  );
}
