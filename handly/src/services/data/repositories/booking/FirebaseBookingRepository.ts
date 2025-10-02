import { type Booking, type TimeSlot } from "@/entities";
import { collection, doc, getDoc, getDocs, addDoc, updateDoc, deleteDoc, query, where, type Firestore } from "firebase/firestore";
import type { IBookingRepository } from "./IBookingRepository";

export class FirebaseBookingRepository implements IBookingRepository {
	private db: Firestore;
	private col;

	constructor(db: Firestore) {
		this.db = db;
		this.col = collection(this.db, "bookings");
	}

	async getById(id: string): Promise<Booking | null> {
		const snap = await getDoc(doc(this.col, id));
		return snap.exists() ? { id: snap.id, ...snap.data() } as Booking : null;
	}

	async getByUserId(userId: string): Promise<Booking[]> {
		const q = query(this.col, where("userId", "==", userId));
		const snap = await getDocs(q);
		return snap.docs.map(d => ({ id: d.id, ...d.data() } as Booking));
	}

	async getByRetailerId(retailerId: string, date: string): Promise<Booking[]> {
		const q = query(this.col, where("retailerId", "==", retailerId), where("date", "==", date));
		const snap = await getDocs(q);
		return snap.docs.map(d => ({ id: d.id, ...d.data() } as Booking));
	}

	async getAll(): Promise<Booking[]> {
		const snap = await getDocs(this.col);
		return snap.docs.map(d => ({ id: d.id, ...d.data() } as Booking));
	}

	async getUpcomingByUserId(userId: string, fromDate: string): Promise<Booking[]> {
		const q = query(this.col, where("userId", "==", userId), where("date", ">=", fromDate));
		const snap = await getDocs(q);
		return snap.docs.map(d => ({ id: d.id, ...d.data() } as Booking));
	}

	async getBookedTimeslots(serviceId: string, date: string): Promise<TimeSlot[]> {
		const q = query(this.col, where("serviceId", "==", serviceId), where("date", "==", date));
		const snap = await getDocs(q);
		return snap.docs.map(d => {
			const data = d.data();
			return { start: data.start, end: data.end } as TimeSlot;
		});
	}

	async create(booking: Omit<Booking, 'id'>): Promise<Booking> {
		const docRef = await addDoc(this.col, booking);
		const snap = await getDoc(docRef);
		return { id: snap.id, ...snap.data() } as Booking;
	}

	async update(id: string, booking: Partial<Booking>): Promise<Booking> {
		const ref = doc(this.col, id);
		await updateDoc(ref, booking);
		const snap = await getDoc(ref);
		return { id: snap.id, ...snap.data() } as Booking;
	}

	async delete(id: string): Promise<void> {
		await deleteDoc(doc(this.col, id));
	}
}
