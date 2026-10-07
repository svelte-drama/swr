import { untrack } from 'svelte'

type MapLike<K, V> = {
	get(key: K): V | undefined
	has(key: K): boolean
	set(key: K, value: V): unknown
}

export function getOrInsert<K, V>(map: MapLike<K, V>, key: NoInfer<K>, fn: () => NoInfer<V>) {
	if (map.has(key)) {
		return map.get(key)!
	}

	const value = fn()
	untrack(() => {
		map.set(key, value)
	})
	return value
}
