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