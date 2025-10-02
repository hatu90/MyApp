import { type Booking, type TimeSlot } from "@/entities";

export interface IBookingRepository {
	getById(id: string): Promise<Booking | null>;
	getByUserId(userId: string): Promise<Booking[]>;
	getByRetailerId(retailerId: string, date: string): Promise<Booking[]>;
	getAll(): Promise<Booking[]>;
	create(booking: Omit<Booking, 'id'>): Promise<Booking>;
	update(id: string, booking: Partial<Booking>): Promise<Booking>;
	delete(id: string): Promise<void>;
	getUpcomingByUserId(userId: string, fromDate: string): Promise<Booking[]>;
	getBookedTimeslots(serviceId: string, date: string): Promise<TimeSlot[]>;
}
