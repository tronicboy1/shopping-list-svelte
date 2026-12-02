import { initializeApp } from 'firebase/app';
import { getAuth, onAuthStateChanged } from 'firebase/auth';
import type { User } from 'firebase/auth';
import { Observable, shareReplay, filter, map } from 'rxjs';
import type {} from 'rxjs';
import { getDatabase } from 'firebase/database';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
	apiKey: 'AIzaSyDcptQdyKd4_E-GlG9TumCqRt3QdFklY8U',
	authDomain: 'listo-da7af.firebaseapp.com',
	projectId: 'listo-da7af',
	storageBucket: 'listo-da7af.firebasestorage.app',
	messagingSenderId: '546953945949',
	appId: '1:546953945949:web:ad582db2f1e7d1f6c2feb4'
};

export class Firebase {
	static instance = this;
	private static firebaseConfig = firebaseConfig;
	private static _authState$?: Observable<User | null>;

	static get app() {
		return initializeApp(this.firebaseConfig);
	}

	static get authState$() {
		return (this._authState$ ||= new Observable<User | null>((observer) => {
			return onAuthStateChanged(
				getAuth(this.app),
				(user) => observer.next(user),
				(error) => observer.error(error)
			);
		}).pipe(shareReplay(1)));
	}

	static get uid$() {
		return this.authState$.pipe(
			filter((user): user is NonNullable<typeof user> => Boolean(user)),
			map((user) => user.uid)
		);
	}

	static get auth() {
		return getAuth(this.app);
	}

	static get db() {
		return getDatabase(this.app);
	}

	static get storage() {
		return getStorage(this.app);
	}
}
