import { type Service } from "@/entities";
import { collection, doc, getDoc, getDocs, addDoc, updateDoc, deleteDoc, query, where, type Firestore } from "firebase/firestore";
import type { IServiceRepository } from "./IServiceRepository";

export class FirebaseServiceRepository implements IServiceRepository {
	private db: Firestore;
	private col;

	constructor(db: Firestore) {
		this.db = db;
		this.col = collection(this.db, "services");
	}

	async getById(id: string): Promise<Service | null> {
		const snap = await getDoc(doc(this.col, id));
		return snap.exists() ? { id: snap.id, ...snap.data() } as Service : null;
	}

	async getAll(): Promise<Service[]> {
		const snap = await getDocs(this.col);
		return snap.docs.map(d => ({ id: d.id, ...d.data() } as Service));
	}

	async getByRetailer(retailerId: string): Promise<Service[]> {
		const q = query(this.col, where("retailerId", "==", retailerId));
		const snap = await getDocs(q);
		return snap.docs.map(d => ({ id: d.id, ...d.data() } as Service));
	}

	async create(service: Omit<Service, 'id'>): Promise<Service> {
		const docRef = await addDoc(this.col, service);
		const snap = await getDoc(docRef);
		return { id: snap.id, ...snap.data() } as Service;
	}

	async update(id: string, service: Partial<Service>): Promise<Service> {
		const ref = doc(this.col, id);
		await updateDoc(ref, service);
		const snap = await getDoc(ref);
		return { id: snap.id, ...snap.data() } as Service;
	}

	async delete(id: string): Promise<void> {
		await deleteDoc(doc(this.col, id));
	}
}
