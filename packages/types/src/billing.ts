/**
 * Tanvion.net — Billing & Finance Domain Types
 */
import type { ID, ISODateString, Money, Status } from './common';

export type InvoiceStatus = 'draft' | 'issued' | 'paid' | 'overdue' | 'cancelled' | 'refunded';

export type PaymentMethod = 'cash' | 'bank_transfer' | 'mobile_banking' | 'online_gateway' | 'cheque';

export type PaymentStatus = 'pending' | 'completed' | 'failed' | 'refunded';

export type Invoice = {
  id: ID;
  invoiceNumber: string;
  customerId: ID;
  amount: Money;
  taxAmount: Money;
  discountAmount: Money;
  totalAmount: Money;
  status: InvoiceStatus;
  issueDate: ISODateString;
  dueDate: ISODateString;
  paidAt?: ISODateString;
  createdAt: ISODateString;
  updatedAt: ISODateString;
};

export type InvoiceItem = {
  id: ID;
  invoiceId: ID;
  description: string;
  quantity: number;
  unitPrice: Money;
  totalPrice: Money;
};

export type Payment = {
  id: ID;
  paymentNumber: string;
  customerId: ID;
  invoiceId?: ID;
  amount: Money;
  method: PaymentMethod;
  status: PaymentStatus;
  transactionId?: string;
  gatewayResponse?: Record<string, unknown>;
  receivedBy?: ID;
  receivedAt: ISODateString;
  createdAt: ISODateString;
};

export type TicketPriority = 'low' | 'medium' | 'high' | 'critical';

export type TicketStatus = 'open' | 'in_progress' | 'resolved' | 'closed' | 'cancelled';

export type Ticket = {
  id: ID;
  ticketNumber: string;
  customerId: ID;
  assignedToId?: ID;
  title: string;
  description: string;
  priority: TicketPriority;
  status: TicketStatus;
  category: string;
  resolvedAt?: ISODateString;
  closedAt?: ISODateString;
  createdAt: ISODateString;
  updatedAt: ISODateString;
};

export type TicketMessage = {
  id: ID;
  ticketId: ID;
  authorId: ID;
  content: string;
  isInternal: boolean;
  createdAt: ISODateString;
};