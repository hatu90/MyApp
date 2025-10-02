import { type Resource } from "@/entities";

export interface IResourceRepository {
	getById(id: string): Promise<Resource | null>;
	getByServiceId(serviceId: string): Promise<Resource[]>;
	getAll(): Promise<Resource[]>;
	create(resource: Omit<Resource, 'id'>): Promise<Resource>;
	update(id: string, resource: Partial<Resource>): Promise<Resource>;
	delete(id: string): Promise<void>;
}
