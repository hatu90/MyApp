/// <reference types="vite/client" />

interface FirebasePlugin {
  hasPermission(success: (hasPermission: boolean) => void, error?: (err: any) => void): void;
  grantPermission(success?: () => void, error?: (err: any) => void): void;
  getToken(success: (token: string) => void, error?: (err: any) => void): void;
  onTokenRefresh(success: (token: string) => void, error?: (err: any) => void): void;
  onMessageReceived(success: (message: any) => void, error?: (err: any) => void): void;
}

interface Window {
  FirebasePlugin: FirebasePlugin;
}
