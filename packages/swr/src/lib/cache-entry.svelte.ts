export type CacheEntry<T> = {
	data: T
	updated: number
}

export function createCacheEntry<T>(data: T): CacheEntry<T> {
	return {
		data: $state.snapshot(data) as T,
		updated: Date.now(),
	}
}
