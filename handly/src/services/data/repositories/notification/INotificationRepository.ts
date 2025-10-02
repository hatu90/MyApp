import type { Notification } from "@/entities";

export interface INotificationRepository {
	create(notification: Omit<Notification, 'id' | 'createdAt' | 'updatedAt'>): Promise<string>;
	getById(id: string): Promise<Notification>;
	getUserNotifications(userId: string): Promise<Notification[]>;
	markAsRead(id: string): Promise<void>;
	update(id: string, notification: Partial<Notification>): Promise<void>;
	delete(id: string): Promise<void>;
}