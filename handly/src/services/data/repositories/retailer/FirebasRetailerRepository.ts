import { type Retailer } from "@/entities";
import { collection, doc, getDoc, getDocs, addDoc, updateDoc, deleteDoc, type Firestore, where, query } from "firebase/firestore";
import type { IRetailerRepository } from "./IRetailerRepository";

export class FirebasRetailerRepository implements IRetailerRepository {
	private db: Firestore;
	private col;

	constructor(db: Firestore) {
		this.db = db;
		this.col = collection(this.db, "retailers");
	}

	async getById(id: string): Promise<Retailer | null> {
		const snap = await getDoc(doc(this.col, id));
		return snap.exists() ? { id: snap.id, ...snap.data() } as Retailer : null;
	}

	async getAll(): Promise<Retailer[]> {
		const snap = await getDocs(this.col);
		return snap.docs.map(d => ({ id: d.id, ...d.data() } as Retailer));
	}

	async create(retailer: Omit<Retailer, 'id'>): Promise<Retailer> {
		const docRef = await addDoc(this.col, retailer);
		const snap = await getDoc(docRef);
		return { id: snap.id, ...snap.data() } as Retailer;
	}

	async update(id: string, retailer: Partial<Retailer>): Promise<Retailer> {
		const ref = doc(this.col, id);
		await updateDoc(ref, retailer);
		const snap = await getDoc(ref);
		return { id: snap.id, ...snap.data() } as Retailer;
	}

	async delete(id: string): Promise<void> {
		await deleteDoc(doc(this.col, id));
	}

  async getByAccountId(accountId: string): Promise<Retailer[]> {
    const accounts = query(this.col, where("accountId", "==", accountId));
    const snap = await getDocs(accounts);
    return snap.docs.map(d => ({ id: d.id, ...d.data() } as Retailer));
  }
}
