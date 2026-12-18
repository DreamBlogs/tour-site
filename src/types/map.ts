export type RegionId =
  | "batken"
  | "talas"
  | "jalal-abad"
  | "osh"
  | "chuy"
  | "naryn"
  | "issyk-kul";

export interface MapBoundingBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface MapPoint {
  x: number;
  y: number;
}

export interface RegionFeature {
  id: RegionId;
  iso: string;
  name: string;
  fullName: string;
  path: string;
  bbox: MapBoundingBox;
  labelPosition: MapPoint;
}

export interface ContourLayer {
  elevation: number;
  major: boolean;
  path: string;
}

export interface KyrgyzstanMapDataset {
  viewBox: {
    width: number;
    height: number;
  };
  attribution: {
    boundaries: string;
    elevation: string;
  };
  regions: RegionFeature[];
  contours: ContourLayer[];
}
