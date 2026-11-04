import { hydratable } from 'svelte'
import { getCacheKey } from './key.js'
import type { Key, ModelName } from './types.js'

export function dehydrate<T>(model: ModelName, key: Key) {
	if (typeof window === 'undefined') return
	const map = (window as unknown as { __svelte?: { h?: Map<string, any> } })?.__svelte?.h
	if (!map) return

	const cache_key = getCacheKey(model, key)
	if (map.has(cache_key)) {
		const data = map.get(cache_key)
		map.delete(cache_key)
		return data as Promise<T>
	}
}

export async function hydrate<T>(model: ModelName, key: Key, fn: () => Promise<T>) {
	// Registered after the fetch so that a failure sends nothing to the browser,
	// which then fetches for itself.
	const data = await fn()
	return hydratable(getCacheKey(model, key), () => data)
}
