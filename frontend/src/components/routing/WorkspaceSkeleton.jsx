// Shown inside the workspace content area while a stored token is exchanged
// for a fresh profile. The sidebar and header stay mounted, so this mirrors
// the opening blocks of a typical page instead of covering the whole screen.
export default function WorkspaceSkeleton() {
  return (
    <div role="status" aria-live="polite" className="animate-pulse">
      <span className="sr-only">Opening your workspace</span>

      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="h-8 w-40 rounded bg-navy/10 sm:h-9 sm:w-48" />
          <div className="mt-4 h-3.5 w-64 max-w-full rounded bg-navy/[0.07]" />
        </div>
        <div className="h-9 w-28 rounded-[4px] bg-navy/[0.07]" />
      </div>
      <div className="mt-[25px] border-t border-border" />

      <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[0, 1, 2, 3].map((item) => (
          <div
            key={item}
            className="rounded-[8px] border border-border bg-surface p-5"
          >
            <div className="h-3 w-24 rounded bg-navy/10" />
            <div className="mt-4 h-7 w-16 rounded bg-navy/10" />
          </div>
        ))}
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="rounded-[8px] border border-border bg-surface p-5">
          <div className="h-3 w-32 rounded bg-navy/10" />
          <div className="mt-5 h-[220px] rounded bg-navy/[0.05]" />
        </div>
        <div className="rounded-[8px] border border-border bg-surface p-5">
          <div className="h-3 w-32 rounded bg-navy/10" />
          <div className="mt-5 space-y-3">
            {[0, 1, 2, 3, 4].map((item) => (
              <div key={item} className="h-10 rounded bg-navy/[0.05]" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
