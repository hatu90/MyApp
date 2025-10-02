
import type { IAuthInterface } from "./IAuthInterface";
import type { User } from "../../entities";
import {
	type Auth,
	signInWithEmailAndPassword,
	createUserWithEmailAndPassword,
	updateProfile,
	signOut,
	onAuthStateChanged
} from "firebase/auth";

// The firebaseAuth instance should be compatible with Firebase Auth JS SDK
// (e.g., from import { getAuth } from "firebase/auth")

export class FirebaseAuthService implements IAuthInterface {
	private firebaseAuth: Auth;

	constructor(firebaseAuth: Auth) {
		this.firebaseAuth = firebaseAuth;
	}

	async login(email: string, password: string): Promise<User> {
		const { user } = await signInWithEmailAndPassword(this.firebaseAuth, email, password);
		return this._toUser(user);
	}

	async register(email: string, password: string, firstName: string, lastName: string): Promise<User> {
		const { user } = await createUserWithEmailAndPassword(this.firebaseAuth, email, password);
		// Optionally update profile with name
		const name = `${firstName} ${lastName}`.trim();
		await updateProfile(user, { displayName: name });
		return this._toUser(user);
	}

	async logout(): Promise<void> {
		await signOut(this.firebaseAuth);
	}

	async getCurrentUser(): Promise<User | null> {
		return new Promise((resolve) => {
			const subscribe = onAuthStateChanged(this.firebaseAuth, (user) => {
				// User is signed in or null
				subscribe(); // Unsubscribe immediately
				resolve(user ? this._toUser(user) : null);
			});
		});
	}

	// Helper to map Firebase user to app User
	private _toUser(user: any): User {
		return {
			id: user.uid,
			name: user.displayName || "",
			email: user.email,
			avatarUrl: user.photoURL || undefined,
		};
	}
}
