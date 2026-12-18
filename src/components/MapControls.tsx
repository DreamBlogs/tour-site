"use client";

import type { RegionFeature } from "@/types/map";

interface MapControlsProps {
  selectedRegion: RegionFeature | null;
  hoveredRegion: RegionFeature | null;
  onReset: () => void;
}

export function MapControls({
  selectedRegion,
  hoveredRegion,
  onReset,
}: MapControlsProps) {
  const activeRegion = hoveredRegion ?? selectedRegion;

  return (
    <>
      {selectedRegion && (
        <div className="pointer-events-auto fixed top-3 right-3 z-20 md:top-7 md:right-7">
          <button
            type="button"
            onClick={onReset}
            aria-label="Reset view to full map of Kyrgyzstan"
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#355944]/30 bg-[#F8F7F2]/95 px-3.5 py-2 text-xs font-medium tracking-wide text-[#262D28] shadow-xs backdrop-blur-sm transition-colors hover:border-[#355944] hover:bg-[#DCE5D5]/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#355944] motion-reduce:transition-none md:px-4 md:py-2.5 md:text-sm"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              fill="none"
              className="h-3.5 w-3.5 stroke-current stroke-[1.6]"
            >
              <path
                d="M10 3.5L5.5 8L10 12.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>Full map</span>
          </button>
        </div>
      )}

      <div
        aria-live="polite"
        aria-atomic="true"
        className="pointer-events-none fixed right-3 bottom-3 left-3 z-10 flex items-end justify-between gap-3 md:right-7 md:bottom-6 md:left-7"
      >
        <div className="rounded-lg border border-[#93AC82]/30 bg-[#F8F7F2]/88 px-3 py-1.5 backdrop-blur-sm md:px-3.5 md:py-2">
          <p className="text-[10px] tracking-[0.18em] text-[#262D28]/65 uppercase">
            {selectedRegion ? "Selected region" : "Region"}
          </p>
          <p className="text-xs font-medium tracking-wide text-[#262D28] md:text-sm">
            {activeRegion ? activeRegion.fullName : "Select a region to explore"}
          </p>
        </div>

        <p className="hidden text-[10px] tracking-wide text-[#262D28]/50 sm:block">
          GeoBoundaries CC BY 4.0 · SRTM Terrain
        </p>
      </div>
    </>
  );
}
