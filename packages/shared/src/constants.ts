/**
 * Tanvion.net — Shared Constants
 */

export const APP_NAME = 'tanvion';
export const APP_VERSION = '0.1.0';

export const PAGINATION_DEFAULT_PAGE = 1;
export const PAGINATION_DEFAULT_PAGE_SIZE = 20;
export const PAGINATION_MAX_PAGE_SIZE = 100;

export const JWT_ACCESS_TOKEN_TTL_SECONDS = 480; // 8 minutes
export const JWT_REFRESH_TOKEN_TTL_SECONDS = 10080; // 7 days

export const PASSWORD_MIN_LENGTH = 8;
export const PASSWORD_MAX_ATTEMPTS = 5;
export const PASSWORD_LOCKOUT_MINUTES = 15;

export const REALTIME_POLL_INTERVAL_MS = 5000;

export const MEDIA_UPLOAD_MAX_SIZE_MB = 20;

export const SUPPORTED_MAP_PROVIDERS = ['leaflet-osm', 'google-maps'] as const;
export type MapProvider = (typeof SUPPORTED_MAP_PROVIDERS)[number];

export const DEFAULT_MAP_PROVIDER: MapProvider = 'leaflet-osm';

export const FIBER_NODE_TYPES = [
  'office',
  'fiber_cable',
  'fiber_core',
  'tz',
  'joint',
  'splitter',
  'port',
  'customer',
] as const;

export const FIBER_EDGE_TYPES = [
  'connects',
  'contains',
  'terminates',
  'splits',
  'serves',
  'feeds',
] as const;

export const SPLITTER_RATIOS = ['1:2', '1:4', '1:8', '1:16', '1:32', '1:64'] as const;

export const OLT_VENDORS = ['Huawei', 'ZTE', 'Nokia', 'FiberHome', 'Cisco', 'Other'] as const;

export const ROUTER_VENDORS = ['MikroTik', 'TP-Link', 'Tenda', 'D-Link', 'Huawei', 'Other'] as const;

export const CURRENCIES = ['BDT', 'USD'] as const;

export const BANGLADESH_DIVISIONS = [
  'Dhaka',
  'Chattogram',
  'Khulna',
  'Rajshahi',
  'Sylhet',
  'Barisal',
  'Rangpur',
  'Mymensingh',
] as const;

export const TIMEZONE = 'Asia/Dhaka';
export const LOCALE = 'bn-BD';