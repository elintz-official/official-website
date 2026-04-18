export default function GlobalLoading() {
  return (
    <main className="section-gap">
      <div className="container-shell">
        <div className="card-surface p-8">
          <div className="loading-shimmer h-5 w-32 rounded-full" />
          <div className="mt-6 space-y-3">
            <div className="loading-shimmer h-10 w-full rounded-2xl" />
            <div className="loading-shimmer h-10 w-5/6 rounded-2xl" />
            <div className="loading-shimmer h-32 w-full rounded-3xl" />
          </div>
        </div>
      </div>
    </main>
  );
}
