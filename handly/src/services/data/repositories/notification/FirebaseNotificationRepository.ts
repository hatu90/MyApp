import { collection, doc, addDoc, getDoc, getDocs, updateDoc, deleteDoc, query, where, orderBy, Timestamp } from "firebase/firestore";
import { getFirestore } from "firebase/firestore";
import type { INotificationRepository } from "./INotificationRepository";
import type { Notification } from "@/entities";

export class FirebaseNotificationRepository implements INotificationRepository {
	private db = getFirestore();
	private collectionName = "notifications";

	async create(notification: Omit<Notification, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
		const now = new Date();
		const docRef = await addDoc(collection(this.db, this.collectionName), {
			...notification,
			createdAt: Timestamp.fromDate(now),
			updatedAt: Timestamp.fromDate(now),
		});
		return docRef.id;
	}

	async getById(id: string): Promise<Notification> {
		const docRef = doc(this.db, this.collectionName, id);
		const docSnap = await getDoc(docRef);
		if (!docSnap.exists()) {
			throw new Error("Notification not found");
		}
		const data = docSnap.data();
		return {
			id: docSnap.id,
			...data,
			createdAt: data.createdAt?.toDate() || new Date(),
			updatedAt: data.updatedAt?.toDate() || new Date(),
		} as Notification;
	}

	async getUserNotifications(userId: string): Promise<Notification[]> {
		const q = query(
			collection(this.db, this.collectionName),
			where("userId", "==", userId),
			orderBy("createdAt", "desc")
		);
		const querySnapshot = await getDocs(q);
		return querySnapshot.docs.map(doc => {
			const data = doc.data();
			return {
				id: doc.id,
				...data,
				createdAt: data.createdAt?.toDate() || new Date(),
				updatedAt: data.updatedAt?.toDate() || new Date(),
			} as Notification;
		});
	}

	async markAsRead(id: string): Promise<void> {
		const docRef = doc(this.db, this.collectionName, id);
		await updateDoc(docRef, {
			read: true,
			updatedAt: Timestamp.fromDate(new Date()),
		});
	}

	async update(id: string, notification: Partial<Notification>): Promise<void> {
		const docRef = doc(this.db, this.collectionName, id);
		const updateData = { ...notification };
		delete updateData.id;
		delete updateData.createdAt;
		await updateDoc(docRef, {
			...updateData,
			updatedAt: Timestamp.fromDate(new Date()),
		});
	}

	async delete(id: string): Promise<void> {
		const docRef = doc(this.db, this.collectionName, id);
		await deleteDoc(docRef);
	}
}