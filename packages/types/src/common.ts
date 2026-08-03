/**
 * Tanvion.net — Common Shared Types
 */

export type ID = string;
export type UUID = string;
export type ISODateString = string;

export type PaginationParams = {
  page: number;
  pageSize: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
};

export type PaginatedResult<T> = {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
};

export type ApiResponse<T> = {
  success: boolean;
  data?: T;
  error?: ApiError;
  meta?: Record<string, unknown>;
};

export type ApiError = {
  code: string;
  message: string;
  details?: unknown;
  correlationId?: string;
  timestamp: string;
};

export type GeoPoint = {
  type: 'Point';
  coordinates: [number, number]; // [longitude, latitude]
};

export type GeoLineString = {
  type: 'LineString';
  coordinates: [number, number][];
};

export type GeoPolygon = {
  type: 'Polygon';
  coordinates: [number, number][][];
};

export type GeoJSON = GeoPoint | GeoLineString | GeoPolygon;

export type Address = {
  house?: string;
  road?: string;
  area?: string;
  city?: string;
  district?: string;
  division?: string;
  country?: string;
  postalCode?: string;
  latitude?: number;
  longitude?: number;
};

export type ContactInfo = {
  phone?: string;
  email?: string;
  alternatePhone?: string;
};

export type AuditMeta = {
  createdAt: ISODateString;
  updatedAt: ISODateString;
  createdBy?: ID;
  updatedBy?: ID;
};

export type Status = 'active' | 'inactive' | 'suspended' | 'deleted';

export type Currency = 'BDT' | 'USD';

export type Money = {
  amount: number;
  currency: Currency;
};

export type DateRange = {
  from: ISODateString;
  to: ISODateString;
};