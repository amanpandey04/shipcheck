export default function LoadingState() {
  return (
    <section
      className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-base-300 bg-base-100/70 px-6 py-10 text-center"
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-secondary/30 bg-secondary/10">
        <span
          className="loading loading-spinner loading-lg text-secondary"
          aria-hidden="true"
        />
      </div>

      <h1 className="font-display text-xl font-bold text-base-content">
        🚀 Waking up the release engine...
      </h1>

      <p className="mt-2 max-w-md text-sm leading-relaxed text-base-content/70">
        The backend may be waking up after a quiet spell. The first load can take a little longer,
        sometimes close to a minute. Keep this tab open, or come back shortly. Your releases will
        be waiting.
      </p>
    </section>
  );
}
