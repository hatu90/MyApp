import type { IAccountRepository } from "./repositories/account/IAccountRepository";
import type { IBookingRepository } from "./repositories/booking/IBookingRepository";
import type { IRetailerRepository } from "./repositories/retailer/IRetailerRepository";
import type { IServiceRepository } from "./repositories/service/IServiceRepository";
import type { IResourceRepository } from "./repositories/resource/IResourceRepository";
import type { INotificationRepository } from "./repositories/notification/INotificationRepository";

export interface IDataService {
	account: IAccountRepository;
	booking: IBookingRepository;
	retailer: IRetailerRepository;
	service: IServiceRepository;
	resource: IResourceRepository;
	notification: INotificationRepository;
}
