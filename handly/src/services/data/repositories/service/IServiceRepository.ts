import { type Service } from "@/entities";

export interface IServiceRepository {
	getById(id: string): Promise<Service | null>;
	getAll(): Promise<Service[]>;
	getByRetailer(retailerId: string): Promise<Service[]>;
	create(service: Omit<Service, 'id'>): Promise<Service>;
	update(id: string, service: Partial<Service>): Promise<Service>;
	delete(id: string): Promise<void>;
}
