import { type Account } from "@/entities";
import { collection, doc, getDoc, getDocs, setDoc, deleteDoc, query, where, type Firestore } from "firebase/firestore";
import type { IAccountRepository } from "./IAccountRepository";

export class FirebaseAccountRepository implements IAccountRepository {
	private db: Firestore;
	private col;

	constructor(db: Firestore) {
		this.db = db;
		this.col = collection(this.db, "accounts");
	}

	async getById(id: string): Promise<Account | null> {
		const snap = await getDoc(doc(this.col, id));
		return snap.exists() ? { id: snap.id, ...snap.data() } as Account : null;
	}

	async getByUserId(userId: string): Promise<Account[]> {
		const q = query(this.col, where("userId", "==", userId));
		const snap = await getDocs(q);
		return snap.docs.map(d => ({ id: d.id, ...d.data() } as Account));
	}

	async getAll(): Promise<Account[]> {
		const snap = await getDocs(this.col);
		return snap.docs.map(d => ({ id: d.id, ...d.data() } as Account));
	}

	async create(userId: string, account: Omit<Account, 'id'>): Promise<Account> {
		await setDoc(
      doc(this.col, userId),
      account
    );
		return { id: userId, ...account } as Account;
	}

	async update(id: string, account: Partial<Account>): Promise<Account> {
		const ref = doc(this.col, id);
		await setDoc(ref, account, { merge: true });
		const snap = await getDoc(ref);
		return { id: snap.id, ...snap.data() } as Account;
	}

	async delete(id: string): Promise<void> {
		await deleteDoc(doc(this.col, id));
	}
}
