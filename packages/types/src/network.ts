/**
 * Tanvion.net — Network Domain Types (OLT, PON, ONU, Router, Switch, MikroTik, PPPoE)
 */
import type { ID, ISODateString, Status } from './common';

export type OltVendor = 'Huawei' | 'ZTE' | 'Nokia' | 'FiberHome' | 'Cisco' | 'Other';

export type OltModel = string;

export type OltStatus = 'online' | 'offline' | 'degraded' | 'maintenance';

export type Olt = {
  id: ID;
  name: string;
  vendor: OltVendor;
  model: OltModel;
  ipAddress: string;
  snmpCommunity: string;
  location?: string;
  rack?: string;
  status: OltStatus;
  ponPortCount: number;
  maxOnuPerPon: number;
  createdAt: ISODateString;
  updatedAt: ISODateString;
};

export type PonPort = {
  id: ID;
  oltId: ID;
  portNumber: number;
  status: Status;
  maxOnu: number;
  currentOnu: number;
  rxPower?: number;
  txPower?: number;
};

export type OnuStatus = 'online' | 'offline' | 'los' | 'dying-gasp' | 'provisioned' | 'unprovisioned';

export type Onu = {
  id: ID;
  serialNumber: string;
  macAddress: string;
  model: string;
  vendor: string;
  oltId: ID;
  ponPortId: ID;
  customerId?: ID;
  status: OnuStatus;
  rxPower?: number;
  txPower?: number;
  distance?: number;
  firmwareVersion?: string;
  lastSeenAt?: ISODateString;
  createdAt: ISODateString;
  updatedAt: ISODateString;
};

export type RouterVendor = 'MikroTik' | 'TP-Link' | 'Tenda' | 'D-Link' | 'Huawei' | 'Other';

export type Router = {
  id: ID;
  serialNumber: string;
  macAddress: string;
  model: string;
  vendor: RouterVendor;
  customerId?: ID;
  firmwareVersion?: string;
  status: Status;
  createdAt: ISODateString;
  updatedAt: ISODateString;
};

export type Switch = {
  id: ID;
  name: string;
  ipAddress: string;
  model: string;
  vendor: string;
  portCount: number;
  status: Status;
  location?: string;
};

export type MikroTik = {
  id: ID;
  name: string;
  ipAddress: string;
  apiPort: number;
  apiSsl: boolean;
  username: string;
  passwordEncrypted: string;
  model: string;
  routerOsVersion: string;
  status: Status;
  location?: string;
};

export type PppoeStatus = 'connected' | 'disconnected' | 'connecting' | 'error';

export type PppoeSession = {
  id: ID;
  username: string;
  customerId?: ID;
  mikrotikId: ID;
  status: PppoeStatus;
  ipAddress?: string;
  macAddress?: string;
  connectedAt?: ISODateString;
  disconnectedAt?: ISODateString;
  downloadBytes?: number;
  uploadBytes?: number;
  downloadRate?: number;
  uploadRate?: number;
};

export type Queue = {
  id: ID;
  name: string;
  mikrotikId: ID;
  customerId?: ID;
  downloadLimitMbps: number;
  uploadLimitMbps: number;
  burstDownloadMbps?: number;
  burstUploadMbps?: number;
  priority: number;
  status: Status;
};

export type TrafficStats = {
  timestamp: ISODateString;
  interfaceId?: ID;
  onuId?: ID;
  customerId?: ID;
  downloadBps: number;
  uploadBps: number;
  downloadBytes: number;
  uploadBytes: number;
};