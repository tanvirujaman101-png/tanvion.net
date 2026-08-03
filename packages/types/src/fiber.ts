/**
 * Tanvion.net — Fiber Digital Twin Domain Types
 *
 * The entire fiber plant is modeled as a graph:
 *  - Nodes: Office, Fiber Cable, Fiber Core, TZ, Joint, Splitter, Port, Customer
 *  - Edges: physical/logical connections between nodes
 */
import type { GeoLineString, GeoPoint, ID, ISODateString, Status } from './common';

export type FiberNodeType =
  | 'office'
  | 'fiber_cable'
  | 'fiber_core'
  | 'tz'
  | 'joint'
  | 'splitter'
  | 'port'
  | 'customer';

export type FiberEdgeType =
  | 'connects'
  | 'contains'
  | 'terminates'
  | 'splits'
  | 'serves'
  | 'feeds';

export type FiberNode = {
  id: ID;
  type: FiberNodeType;
  name: string;
  code?: string;
  location?: GeoPoint;
  metadata?: Record<string, unknown>;
  status: Status;
  createdAt: ISODateString;
  updatedAt: ISODateString;
};

export type FiberEdge = {
  id: ID;
  fromNodeId: ID;
  toNodeId: ID;
  type: FiberEdgeType;
  metadata?: Record<string, unknown>;
  createdAt: ISODateString;
};

export type Office = {
  id: ID;
  name: string;
  code: string;
  address: string;
  location: GeoPoint;
  branchId?: ID;
  status: Status;
};

export type FiberCable = {
  id: ID;
  name: string;
  code: string;
  coreCount: number;
  route: GeoLineString;
  lengthMeters: number;
  officeId: ID;
  status: Status;
};

export type FiberCore = {
  id: ID;
  cableId: ID;
  coreNumber: number;
  color: string;
  status: Status;
};

export type TerminalZone = {
  id: ID;
  name: string;
  code: string;
  location: GeoPoint;
  capacity: number;
  status: Status;
};

export type JointBox = {
  id: ID;
  name: string;
  code: string;
  location: GeoPoint;
  type: 'closure' | 'box' | 'manhole';
  status: Status;
};

export type Splitter = {
  id: ID;
  name: string;
  code: string;
  location: GeoPoint;
  ratio: '1:2' | '1:4' | '1:8' | '1:16' | '1:32' | '1:64';
  portCount: number;
  status: Status;
};

export type FiberPort = {
  id: ID;
  name: string;
  code: string;
  splitterId?: ID;
  oltId?: ID;
  ponPortNumber?: number;
  status: Status;
};

export type FiberPath = {
  nodes: FiberNode[];
  edges: FiberEdge[];
  totalDistanceMeters: number;
};

export type FiberCutImpact = {
  cutNodeId: ID;
  cutNodeType: FiberNodeType;
  affectedCustomers: ID[];
  affectedOnus: ID[];
  affectedRouters: ID[];
  affectedSwitches: ID[];
  affectedSplitters: ID[];
  affectedRevenuePerDay: number;
  repairDistanceMeters: number;
  repairHistory: string[];
  estimatedFiberRequiredMeters: number;
  alternativeRoutes: FiberPath[];
  recommendedTechnicianIds: ID[];
  severity: 'low' | 'medium' | 'high' | 'critical';
};