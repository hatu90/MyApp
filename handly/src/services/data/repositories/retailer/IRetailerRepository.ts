import { type Retailer } from "@/entities";

export interface IRetailerRepository {
	getById(id: string): Promise<Retailer | null>;
	getAll(): Promise<Retailer[]>;
  getByAccountId(accountId: string): Promise<Retailer[]>;
	create(retailer: Omit<Retailer, 'id'>): Promise<Retailer>;
	update(id: string, retailer: Partial<Retailer>): Promise<Retailer>;
	delete(id: string): Promise<void>;
}
