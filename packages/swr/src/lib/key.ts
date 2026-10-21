import { SWR_VERSION, type CacheKey, type Key, type ModelName } from '#lib/types.js'

export function getKey(id: any) {
	if (id === undefined) {
		return 'undefined' as Key
	}
	return JSON.stringify(sortKeysDeep(id)) as Key
}

export function reverseKey(key: Key) {
	if (key === 'undefined') {
		return undefined
	}
	return JSON.parse(key)
}

export function getCacheKey(name: ModelName, key: Key) {
	return [`SWR.${SWR_VERSION}`, name, key].join('\u0000') as CacheKey
}

function sortKeysDeep(value: unknown): unknown {
	if (Array.isArray(value)) {
		return value.map(sortKeysDeep)
	}

	if (value !== null && typeof value === 'object') {
		// toJSON support (e.g. Date), mirroring JSON.stringify's own behavior
		if (typeof (value as any).toJSON === 'function') {
			return sortKeysDeep((value as any).toJSON())
		}

		const sortedKeys = Object.keys(value as Record<string, unknown>).sort()
		const result: Record<string, unknown> = {}
		for (const key of sortedKeys) {
			result[key] = sortKeysDeep((value as Record<string, unknown>)[key])
		}
		return result
	}

	return value
}
