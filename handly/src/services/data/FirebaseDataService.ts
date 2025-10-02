import type { Firestore } from "firebase/firestore";
import type { IDataService } from "./IDataService";
import { FirebaseAccountRepository } from "./repositories/account/FirebaseAccountRepository";
import { FirebaseBookingRepository } from "./repositories/booking/FirebaseBookingRepository";
import { FirebasRetailerRepository } from "./repositories/retailer/FirebasRetailerRepository";
import { FirebaseServiceRepository } from "./repositories/service/FirebaseServiceRepository";
import { FirebaseResourceRepository } from "./repositories/resource/FirebaseResourceRepository";
import { FirebaseNotificationRepository } from "./repositories/notification/FirebaseNotificationRepository";

export class FirebaseDataService implements IDataService {
	account;
	booking;
	retailer;
	service;
	resource;
	notification;

	constructor(db: Firestore) {
		this.account = new FirebaseAccountRepository(db);
		this.booking = new FirebaseBookingRepository(db);
		this.retailer = new FirebasRetailerRepository(db);
		this.service = new FirebaseServiceRepository(db);
		this.resource = new FirebaseResourceRepository(db);
		this.notification = new FirebaseNotificationRepository();
	}
}
