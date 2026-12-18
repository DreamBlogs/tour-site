"use client";

interface OverlaySidebarProps {
  hasSelection: boolean;
  onExploreReset: () => void;
}

const NAV_ITEMS = [
  { label: "Explore", implemented: true },
  { label: "Tours", implemented: false },
  { label: "About", implemented: false },
  { label: "Contact", implemented: false },
] as const;

export function OverlaySidebar({
  hasSelection,
  onExploreReset,
}: OverlaySidebarProps) {
  return (
    <aside
      aria-label="Site navigation"
      className="pointer-events-auto fixed top-3 left-3 z-20 rounded-xl border border-[#93AC82]/35 bg-[#F8F7F2]/90 px-3.5 py-3 backdrop-blur-sm md:top-7 md:left-7 md:px-5 md:py-4"
    >
      <div className="mb-2.5 border-b border-[#93AC82]/25 pb-2 md:mb-3.5 md:pb-2.5">
        <p className="text-[10px] font-semibold tracking-[0.22em] text-[#262D28] uppercase md:text-[11px]">
          Kyrgyzstan
        </p>
      </div>

      <nav aria-label="Primary">
        <ul className="flex flex-col gap-1 md:gap-1.5">
          {NAV_ITEMS.map((item) => {
            if (item.implemented) {
              return (
                <li key={item.label}>
                  <button
                    type="button"
                    aria-current="page"
                    onClick={hasSelection ? onExploreReset : undefined}
                    className="flex w-full items-center gap-2 rounded-md py-1 text-left text-xs font-medium tracking-wide text-[#262D28] transition-colors hover:text-[#355944] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#355944] motion-reduce:transition-none md:text-sm"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#355944]"
                    />
                    <span>{item.label}</span>
                  </button>
                </li>
              );
            }

            return (
              <li key={item.label}>
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  title={`${item.label} is not available yet`}
                  className="flex w-full cursor-not-allowed items-center justify-between gap-3 rounded-md py-1 text-left text-xs tracking-wide text-[#262D28]/40 select-none md:gap-5 md:text-sm"
                >
                  <span className="pl-3.5">{item.label}</span>
                  <span className="text-[9px] tracking-[0.14em] text-[#262D28]/35 uppercase md:text-[10px]">
                    Soon
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
