import type { IAuthInterface } from "./auth/IAuthInterface";
import type { IDataService } from "./data/IDataService";

export interface IService {
	auth: IAuthInterface;
	data: IDataService;
}
