"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { KyrgyzstanMap } from "@/components/KyrgyzstanMap";
import { MapControls } from "@/components/MapControls";
import { OverlaySidebar } from "@/components/OverlaySidebar";
import { KYRGYZSTAN_MAP_DATA } from "@/data/kyrgyzstanMapData";
import type { RegionId } from "@/types/map";

export function MapExperience() {
  const [selectedRegionId, setSelectedRegionId] = useState<RegionId | null>(
    null
  );
  const [hoveredRegionId, setHoveredRegionId] = useState<RegionId | null>(null);

  const selectedRegion = useMemo(
    () =>
      KYRGYZSTAN_MAP_DATA.regions.find((r) => r.id === selectedRegionId) ??
      null,
    [selectedRegionId]
  );

  const hoveredRegion = useMemo(
    () =>
      KYRGYZSTAN_MAP_DATA.regions.find((r) => r.id === hoveredRegionId) ?? null,
    [hoveredRegionId]
  );

  const handleReset = useCallback(() => {
    setSelectedRegionId(null);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && selectedRegionId !== null) {
        setSelectedRegionId(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedRegionId]);

  return (
    <main className="relative h-dvh w-screen overflow-hidden bg-[#F8F7F2]">
      <OverlaySidebar
        hasSelection={selectedRegionId !== null}
        onExploreReset={handleReset}
      />

      <KyrgyzstanMap
        selectedRegionId={selectedRegionId}
        hoveredRegionId={hoveredRegionId}
        onSelectRegion={setSelectedRegionId}
        onHoverRegion={setHoveredRegionId}
        onReset={handleReset}
      />

      <MapControls
        selectedRegion={selectedRegion}
        hoveredRegion={hoveredRegion}
        onReset={handleReset}
      />
    </main>
  );
}
