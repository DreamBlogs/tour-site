"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { KYRGYZSTAN_MAP_DATA } from "@/data/kyrgyzstanMapData";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { computeCameraViewBox } from "@/lib/camera";
import type { MapBoundingBox, RegionFeature, RegionId } from "@/types/map";

interface KyrgyzstanMapProps {
  selectedRegionId: RegionId | null;
  hoveredRegionId: RegionId | null;
  onSelectRegion: (id: RegionId) => void;
  onHoverRegion: (id: RegionId | null) => void;
  onReset: () => void;
}

const FULL_MAP_BOUNDS: MapBoundingBox = {
  x: 0,
  y: 0,
  width: KYRGYZSTAN_MAP_DATA.viewBox.width,
  height: KYRGYZSTAN_MAP_DATA.viewBox.height,
};

export function KyrgyzstanMap({
  selectedRegionId,
  hoveredRegionId,
  onSelectRegion,
  onHoverRegion,
  onReset,
}: KyrgyzstanMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const regionPathRefs = useRef<Array<SVGPathElement | null>>([]);
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const hasInitializedRef = useRef(false);

  const cameraRef = useRef<MapBoundingBox>({ ...FULL_MAP_BOUNDS });
  const [focusedRegionId, setFocusedRegionId] = useState<RegionId | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const { regions, contours } = KYRGYZSTAN_MAP_DATA;

  const selectedRegion: RegionFeature | null = useMemo(
    () => regions.find((r) => r.id === selectedRegionId) ?? null,
    [regions, selectedRegionId]
  );

  const focusedRegion: RegionFeature | null = useMemo(
    () => regions.find((r) => r.id === focusedRegionId) ?? null,
    [regions, focusedRegionId]
  );

  const applyCameraToDom = useCallback(
    (box: MapBoundingBox, containerWidth: number) => {
      const svg = svgRef.current;
      if (!svg) return;

      svg.setAttribute(
        "viewBox",
        `${box.x.toFixed(2)} ${box.y.toFixed(2)} ${box.width.toFixed(2)} ${box.height.toFixed(2)}`
      );

      const safeWidth = Math.max(containerWidth, 1);
      const unitsPerPx = box.width / safeWidth;
      const isCompact = safeWidth < 640;

      const baseLabelPx = isCompact ? 9.5 : 12.5;
      const activeLabelPx = isCompact ? 12.5 : 15.5;
      const haloPx = isCompact ? 2.4 : 3.2;

      svg.style.setProperty(
        "--label-size",
        `${(baseLabelPx * unitsPerPx).toFixed(2)}px`
      );
      svg.style.setProperty(
        "--label-size-active",
        `${(activeLabelPx * unitsPerPx).toFixed(2)}px`
      );
      svg.style.setProperty(
        "--halo-size",
        `${(haloPx * unitsPerPx).toFixed(2)}px`
      );
    },
    []
  );

  const moveCamera = useCallback(
    (animate: boolean) => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const targetBox = selectedRegion
        ? computeCameraViewBox(
            selectedRegion.bbox,
            { width: rect.width, height: rect.height },
            { paddingFactor: 1.38, isRegionZoom: true }
          )
        : computeCameraViewBox(
            FULL_MAP_BOUNDS,
            { width: rect.width, height: rect.height },
            { paddingFactor: 1.0, isRegionZoom: false }
          );

      tweenRef.current?.kill();

      if (!animate || prefersReducedMotion) {
        cameraRef.current = { ...targetBox };
        applyCameraToDom(cameraRef.current, rect.width);
        return;
      }

      tweenRef.current = gsap.to(cameraRef.current, {
        x: targetBox.x,
        y: targetBox.y,
        width: targetBox.width,
        height: targetBox.height,
        duration: 0.85,
        ease: "power3.inOut",
        onUpdate: () => {
          applyCameraToDom(cameraRef.current, rect.width);
        },
      });
    },
    [applyCameraToDom, prefersReducedMotion, selectedRegion]
  );

  // Trigger camera update on selection change or initial mount
  useEffect(() => {
    const shouldAnimate = hasInitializedRef.current;
    hasInitializedRef.current = true;
    moveCamera(shouldAnimate);

    return () => {
      tweenRef.current?.kill();
    };
  }, [moveCamera]);

  // Refit cleanly when viewport resizes without animation lag
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new ResizeObserver(() => {
      moveCamera(false);
    });

    observer.observe(container);
    return () => observer.disconnect();
  }, [moveCamera]);

  const handleRegionKeyDown = (
    event: React.KeyboardEvent<SVGPathElement>,
    index: number,
    regionId: RegionId
  ) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onSelectRegion(regionId);
      return;
    }

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      const nextIndex = (index + 1) % regions.length;
      regionPathRefs.current[nextIndex]?.focus();
      return;
    }

    if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      const prevIndex = (index - 1 + regions.length) % regions.length;
      regionPathRefs.current[prevIndex]?.focus();
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative h-dvh w-screen overflow-hidden bg-[#F8F7F2] select-none"
    >
      <svg
        ref={svgRef}
        role="group"
        aria-label="Interactive topographic map of Kyrgyzstan with seven administrative regions"
        viewBox={`0 0 ${FULL_MAP_BOUNDS.width} ${FULL_MAP_BOUNDS.height}`}
        preserveAspectRatio="xMidYMid meet"
        onClick={() => {
          if (selectedRegionId) {
            onReset();
          }
        }}
        className="block h-full w-full touch-manipulation"
      >
        <defs>
          <clipPath id="kgz-country-clip">
            {regions.map((region) => (
              <path
                key={`clip-${region.id}`}
                d={region.path}
                clipRule="evenodd"
              />
            ))}
          </clipPath>

          {selectedRegion && (
            <clipPath id="kgz-selected-region-clip">
              <path d={selectedRegion.path} clipRule="evenodd" />
            </clipPath>
          )}
        </defs>

        {/* Interactive Administrative Regions */}
        <g aria-label="Administrative regions of Kyrgyzstan">
          {regions.map((region, index) => {
            const isSelected = selectedRegionId === region.id;
            const isHovered = hoveredRegionId === region.id;

            return (
              <path
                key={region.id}
                ref={(el) => {
                  regionPathRefs.current[index] = el;
                }}
                d={region.path}
                fillRule="evenodd"
                role="button"
                tabIndex={0}
                aria-label={region.fullName}
                aria-pressed={isSelected}
                data-region-id={region.id}
                data-selected={isSelected ? "true" : "false"}
                data-hovered={isHovered ? "true" : "false"}
                className="region-path"
                onClick={(event) => {
                  event.stopPropagation();
                  onSelectRegion(region.id);
                }}
                onPointerEnter={(event) => {
                  if (event.pointerType !== "touch") {
                    onHoverRegion(region.id);
                  }
                }}
                onPointerLeave={(event) => {
                  if (event.pointerType !== "touch") {
                    onHoverRegion(null);
                  }
                }}
                onFocus={() => {
                  setFocusedRegionId(region.id);
                  onHoverRegion(region.id);
                }}
                onBlur={() => {
                  setFocusedRegionId((prev) =>
                    prev === region.id ? null : prev
                  );
                  onHoverRegion(null);
                }}
                onKeyDown={(event) =>
                  handleRegionKeyDown(event, index, region.id)
                }
              />
            );
          })}
        </g>

        {/* Topographic Contour Lines (SRTM/GMTED elevation bands) */}
        <g
          clipPath="url(#kgz-country-clip)"
          className="pointer-events-none"
          aria-hidden="true"
        >
          {contours.map((contour) => (
            <path
              key={`contour-base-${contour.elevation}`}
              d={contour.path}
              fill="none"
              stroke="#355944"
              strokeOpacity={contour.major ? 0.26 : 0.16}
              strokeWidth={contour.major ? 1.1 : 0.75}
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </g>

        {/* Lightened accent contours inside selected region for crisp legibility on #355944 */}
        {selectedRegion && (
          <g
            clipPath="url(#kgz-selected-region-clip)"
            className="pointer-events-none"
            aria-hidden="true"
          >
            {contours.map((contour) => (
              <path
                key={`contour-selected-${contour.elevation}`}
                d={contour.path}
                fill="none"
                stroke="#93AC82"
                strokeOpacity={contour.major ? 0.48 : 0.3}
                strokeWidth={contour.major ? 1.15 : 0.8}
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </g>
        )}

        {/* Re-stroke internal boundaries above contours so region borders remain crisp */}
        <g className="pointer-events-none" aria-hidden="true">
          {regions.map((region) => (
            <path
              key={`border-${region.id}`}
              d={region.path}
              fill="none"
              stroke="#F8F7F2"
              strokeWidth={1.5}
              vectorEffect="non-scaling-stroke"
            />
          ))}

          {focusedRegion && (
            <path
              d={focusedRegion.path}
              fill="none"
              stroke="#262D28"
              strokeWidth={2.25}
              vectorEffect="non-scaling-stroke"
            />
          )}
        </g>

        {/* Region Name Labels */}
        <g className="pointer-events-none" aria-hidden="true">
          {regions.map((region) => {
            const isSelected = selectedRegionId === region.id;
            const isDimmed =
              selectedRegionId !== null &&
              !isSelected &&
              hoveredRegionId !== region.id;

            return (
              <text
                key={`label-${region.id}`}
                x={region.labelPosition.x}
                y={region.labelPosition.y}
                textAnchor="middle"
                dominantBaseline="central"
                data-selected={isSelected ? "true" : "false"}
                data-dimmed={isDimmed ? "true" : "false"}
                className="region-label"
              >
                {region.name}
              </text>
            );
          })}
        </g>
      </svg>
    </div>
  );
}
