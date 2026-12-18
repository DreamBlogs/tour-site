import type { MapBoundingBox } from "@/types/map";

export interface ViewportSize {
  width: number;
  height: number;
}

/**
 * Fits a target SVG bounding box into the container's exact aspect ratio
 * so GSAP viewBox interpolation never distorts or jumps aspect ratio,
 * and visually offsets around the minimal overlay UI when space permits.
 */
export function computeCameraViewBox(
  targetBox: MapBoundingBox,
  viewport: ViewportSize,
  options: {
    paddingFactor: number;
    isRegionZoom: boolean;
  }
): MapBoundingBox {
  const safeW = Math.max(viewport.width, 1);
  const safeH = Math.max(viewport.height, 1);
  const viewportAspect = safeW / safeH;

  const isDesktop = safeW >= 768;

  // Reserve subtle breathing room for the top-left overlay sidebar
  const insetLeftPx = isDesktop ? (options.isRegionZoom ? 160 : 120) : 0;
  const insetTopPx = !isDesktop ? (options.isRegionZoom ? 110 : 72) : 0;
  const insetBottomPx = !isDesktop && options.isRegionZoom ? 56 : 0;

  const usableW = Math.max(safeW - insetLeftPx, safeW * 0.62);
  const usableH = Math.max(safeH - insetTopPx - insetBottomPx, safeH * 0.55);

  const paddedW = targetBox.width * options.paddingFactor;
  const paddedH = targetBox.height * options.paddingFactor;

  // Determine how many SVG units per CSS pixel are required to fit targetBox inside usable area
  const unitsPerPx = Math.max(paddedW / usableW, paddedH / usableH);

  const viewWidth = unitsPerPx * safeW;
  const viewHeight = viewWidth / viewportAspect;

  const targetCenterX = targetBox.x + targetBox.width * 0.5;
  const targetCenterY = targetBox.y + targetBox.height * 0.5;

  // Shift camera slightly left/up so the target centers in the unobstructed area
  const usableCenterOffsetPxX = insetLeftPx * 0.5;
  const usableCenterOffsetPxY = (insetTopPx - insetBottomPx) * 0.5;

  const viewX = targetCenterX - viewWidth * 0.5 - usableCenterOffsetPxX * unitsPerPx;
  const viewY = targetCenterY - viewHeight * 0.5 - usableCenterOffsetPxY * unitsPerPx;

  return {
    x: viewX,
    y: viewY,
    width: viewWidth,
    height: viewHeight,
  };
}
