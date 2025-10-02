export interface TimeSlot {
  start: string; // ISO time or datetime string
  end: string;   // ISO time or datexport interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  read: boolean;
  type: 'booking' | 'reminder' | 'system' | 'promotion';
  data?: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
}ing
}

export enum AccountMode {
  RETAILER = "retailer",
  USER = "user",
}

export interface Category {
  id: string;
  name: string;
  description?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
}

export interface Account {
  id: string;
  currentMode: AccountMode;
  firstName: string;
  lastName: string;
  phone?: string;
  fcmToken?: string;
  lastLogin?: Date;
}

export interface Retailer {
  id: string;
  description?: string;
  accountId: string;
  name: string;
  address: string;
  phone?: string;
  email?: string;
}

export enum ServiceMode {
  STORE = "store",
  HOME = "home",
  FLEXIBLE = "flexible",
  ONLINE = "online",
}

export interface Service {
  id: string;
  retailerId: string;
  retailerName: string;
  categoryName: string;
  categoryId: string;
  name: string;
  description?: string;
  price?: number;
  durationMinutes?: number;
  mode: ServiceMode;
  timeSlots?: TimeSlot[];
}

export interface Resource {
  id: string;
  serviceId: string;
  name: string;
  price?: number;
  durationMinutes?: number;
  timeSlots?: TimeSlot[];
  description?: string;
}

export enum BookingStatusEnum {
  PENDING = "pending",
  CONFIRMED = "confirmed",
  CANCELLED = "cancelled",
  COMPLETED = "completed",
}

export interface Booking {
  id: string;
  userId?: string;
  retailerId: string;
  serviceId: string;
  resourceIds?: string[];
  date: string; // ISO date string
  start: string; // Time
  end: string;   // Time
  status: BookingStatusEnum;
  userName?: string;
  userEmail?: string;
  userPhone?: string;
}

export interface UnAuthBooking {
  id: string;
  retailerId: string;
  serviceId: string;
  resourceId?: string;
  date: string; // ISO date string
  start: string; // Time
  end: string;   // Time
  status: BookingStatusEnum;
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
}


export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  read: boolean;
  type: 'booking' | 'reminder' | 'system' | 'promotion';
  data?: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
}
