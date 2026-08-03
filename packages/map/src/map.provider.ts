import type { GeoPoint, GeoLineString } from '@tanvion/types';

export type MapProviderType = 'leaflet-osm' | 'google-maps';

export interface MapProvider {
  type: MapProviderType;
  renderMap(container: HTMLElement, center: GeoPoint, zoom: number): void;
  addMarker(point: GeoPoint, options?: Record<string, unknown>): void;
  addPolyline(line: GeoLineString, options?: Record<string, unknown>): void;
  fitBounds(points: GeoPoint[]): void;
  destroy(): void;
}

export interface MapConfig {
  provider: MapProviderType;
  apiKey?: string;
  defaultCenter: GeoPoint;
  defaultZoom: number;
}