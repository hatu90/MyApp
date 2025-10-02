import { type Account } from "@/entities";

export interface IAccountRepository {
	getById(id: string): Promise<Account | null>;
	getByUserId(userId: string): Promise<Account[]>;
	getAll(): Promise<Account[]>;
	create(userId: string, account: Omit<Account, 'id'>): Promise<Account>;
	update(id: string, account: Partial<Account>): Promise<Account>;
	delete(id: string): Promise<void>;
}
