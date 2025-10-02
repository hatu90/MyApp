import type { User, Account } from "@/entities";

export interface IAuthInterface {
	/**
	 * Login with email and password
	 */
	login(email: string, password: string): Promise<User>;

	/**
	 * Register a new user
	 */
	register(email: string, password: string, firstName: string, lastName: string): Promise<User>;

	/**
	 * Logout the current user
	 */
	logout(): Promise<void>;

	/**
	 * Get the currently authenticated user, or null if not logged in
	 */
	getCurrentUser(): Promise<User | null>;

	/**
	 * Optionally, get the current user's account(s)
	 */
	getAccounts?(): Promise<Account[]>;

	/**
	 * Optionally, refresh the authentication token
	 */
	refreshToken?(): Promise<string>;
}
