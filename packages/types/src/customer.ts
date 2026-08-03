/**
 * Tanvion.net — Customer & CRM Domain Types
 */
import type { Address, ContactInfo, ID, ISODateString, Status } from './common';

export type CustomerType = 'residential' | 'business' | 'enterprise' | 'government';

export type CustomerStatus = 'lead' | 'prospect' | 'active' | 'suspended' | 'disconnected' | 'churned';

export type Customer = {
  id: ID;
  customerCode: string;
  type: CustomerType;
  name: string;
  contact: ContactInfo;
  address: Address;
  status: CustomerStatus;
  branchId?: ID;
  packageId?: ID;
  onuId?: ID;
  routerId?: ID;
  fiberPortId?: ID;
  pppoeUsername?: string;
  joinedAt?: ISODateString;
  createdAt: ISODateString;
  updatedAt: ISODateString;
};

export type CustomerDocument = {
  id: ID;
  customerId: ID;
  type: 'nid' | 'passport' | 'birth_certificate' | 'trade_license' | 'other';
  documentNumber: string;
  fileUrl: string;
  verified: boolean;
  createdAt: ISODateString;
};

export type CustomerNote = {
  id: ID;
  customerId: ID;
  authorId: ID;
  content: string;
  createdAt: ISODateString;
};

export type CustomerActivity = {
  id: ID;
  customerId: ID;
  type: 'call' | 'visit' | 'email' | 'sms' | 'note' | 'status_change';
  description: string;
  performedBy: ID;
  createdAt: ISODateString;
};

export type Package = {
  id: ID;
  name: string;
  code: string;
  downloadMbps: number;
  uploadMbps: number;
  monthlyPrice: number;
  setupFee: number;
  description?: string;
  status: Status;
  createdAt: ISODateString;
  updatedAt: ISODateString;
};