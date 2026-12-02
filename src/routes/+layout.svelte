<script lang="ts">
	import { goto } from '$app/navigation';
	import { Firebase } from '$lib/firebase';
	import { first, map } from 'rxjs';

	if (process.env.NODE_ENV === 'development') {
		//@ts-ignore
		self.FIREBASE_APPCHECK_DEBUG_TOKEN = true;
	}

	Firebase.authState$
		.pipe(
			first(),
			map((user) => Boolean(user))
		)
		.subscribe((isLoggedIn) => {
			if (isLoggedIn) return;
			goto('/auth');
		});
</script>

<slot />

<style>
</style>
