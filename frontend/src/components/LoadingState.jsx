export default function LoadingState() {
  return (
    <section
      className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-base-300 bg-base-100/70 px-6 py-10 text-center"
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-secondary/30 bg-secondary/10">
        <span className="loading loading-spinner loading-lg text-secondary" aria-hidden="true" />
      </div>

      <h4 className="loading-state-title text-xl font-bold text-base-content">
        Roses are red, I forgot how to rhyme...
      </h4>

      <div className="mt-2 max-w-md space-y-2">
        <p className="font-mono font-bold text-sm leading-relaxed text-base-content/70">
          The server takes a minute.
        </p>
        <p className="font-mono font-bold text-sm leading-relaxed text-base-content/70">
          Give it some time.
        </p>
      </div>
    </section>
  );
}
