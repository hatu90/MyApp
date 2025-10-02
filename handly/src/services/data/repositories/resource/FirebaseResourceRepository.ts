import { type Resource } from "@/entities";
import { collection, doc, getDoc, getDocs, addDoc, updateDoc, deleteDoc, query, where, type Firestore } from "firebase/firestore";
import type { IResourceRepository } from "./IResourceRepository";

export class FirebaseResourceRepository implements IResourceRepository {
	private db: Firestore;
	private col;

	constructor(db: Firestore) {
		this.db = db;
		this.col = collection(this.db, "resources");
	}

	async getById(id: string): Promise<Resource | null> {
		const snap = await getDoc(doc(this.col, id));
		return snap.exists() ? { id: snap.id, ...snap.data() } as Resource : null;
	}

	async getByServiceId(serviceId: string): Promise<Resource[]> {
		const q = query(this.col, where("serviceId", "==", serviceId));
		const snap = await getDocs(q);
		return snap.docs.map(d => ({ id: d.id, ...d.data() } as Resource));
	}

	async getAll(): Promise<Resource[]> {
		const snap = await getDocs(this.col);
		return snap.docs.map(d => ({ id: d.id, ...d.data() } as Resource));
	}

	async create(resource: Omit<Resource, 'id'>): Promise<Resource> {
		const docRef = await addDoc(this.col, resource);
		const snap = await getDoc(docRef);
		return { id: snap.id, ...snap.data() } as Resource;
	}

	async update(id: string, resource: Partial<Resource>): Promise<Resource> {
		const ref = doc(this.col, id);
		await updateDoc(ref, resource);
		const snap = await getDoc(ref);
		return { id: snap.id, ...snap.data() } as Resource;
	}

	async delete(id: string): Promise<void> {
		await deleteDoc(doc(this.col, id));
	}
}
