/**
 * Tanvion.net — Realtime / Socket.IO Domain Types
 */
import type { ID, ISODateString } from './common';

export type RealtimeEventType =
  | 'onu_status'
  | 'pppoe_status'
  | 'traffic'
  | 'bandwidth'
  | 'alarm'
  | 'notification'
  | 'ticket_update'
  | 'fiber_cut'
  | 'olt_status'
  | 'system_health';

export type RealtimeEventDirection = 'client-to-server' | 'server-to-client' | 'broadcast';

export type RealtimeEvent = {
  id: string;
  type: RealtimeEventType;
  direction: RealtimeEventDirection;
  payload: Record<string, unknown>;
  timestamp: ISODateString;
  correlationId?: string;
};

export type OnuStatusEvent = {
  onuId: ID;
  serialNumber: string;
  status: 'online' | 'offline' | 'los' | 'dying-gasp';
  rxPower?: number;
  txPower?: number;
  ponPortId: ID;
  oltId: ID;
};

export type PppoeStatusEvent = {
  sessionId: ID;
  username: string;
  customerId?: ID;
  status: 'connected' | 'disconnected' | 'connecting' | 'error';
  ipAddress?: string;
  macAddress?: string;
  downloadRate?: number;
  uploadRate?: number;
};

export type TrafficEvent = {
  interfaceId?: ID;
  onuId?: ID;
  customerId?: ID;
  downloadBps: number;
  uploadBps: number;
  downloadBytes: number;
  uploadBytes: number;
  timestamp: ISODateString;
};

export type AlarmSeverity = 'info' | 'warning' | 'minor' | 'major' | 'critical';

export type Alarm = {
  id: ID;
  sourceType: 'olt' | 'onu' | 'pon' | 'fiber' | 'system';
  sourceId: ID;
  severity: AlarmSeverity;
  code: string;
  message: string;
  acknowledged: boolean;
  acknowledgedBy?: ID;
  acknowledgedAt?: ISODateString;
  resolvedAt?: ISODateString;
  createdAt: ISODateString;
};

export type NotificationType = 'info' | 'success' | 'warning' | 'error';

export type Notification = {
  id: ID;
  userId?: ID;
  type: NotificationType;
  title: string;
  message: string;
  read: boolean;
  readAt?: ISODateString;
  metadata?: Record<string, unknown>;
  createdAt: ISODateString;
};