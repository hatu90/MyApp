import type { IService } from "./IService";

const AUTH_SERVICE = import.meta.env.VITE_AUTH_SERVICE;
const DATA_SERVICE = import.meta.env.VITE_DATA_SERVICE;

export default class Service {
  static instance: IService;
  static async getInstance(): Promise<IService> {
    if (Service.instance) {
      return Service.instance;
    }
    let authService = null;
    let dataService = null;
    if (AUTH_SERVICE === "firebase") {
      const { FirebaseAuthService } = await import("./auth/FirebaseAuthService");
      const { auth } = await import("./firebase");
      authService = new FirebaseAuthService(auth);
    } else {
      throw new Error(`Unsupported auth service: VITE_AUTH_SERVICE=${AUTH_SERVICE}`);
    }

    if (DATA_SERVICE === "firebase") {
      const { FirebaseDataService } = await import("./data/FirebaseDataService");
      const { db } = await import("./firebase");
      dataService = new FirebaseDataService(db);
    } else {
      throw new Error(`Unsupported data service: VITE_DATA_SERVICE=${DATA_SERVICE}`);
    }

    Service.instance = {
      auth: authService,
      data: dataService
    };

    return Service.instance;
  }
}