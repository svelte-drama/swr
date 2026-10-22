import { getCell, getCellMap } from './cell/index.js'
import type { Key, MaybePromise, Model, ModelName, Resource } from './types.js'
import { getKey, reverseKey } from './key.js'
import { createResource } from './resource.svelte.js'
import { untrack } from 'svelte'
import { DB } from './db/index.js'
import { memoize } from './util/memoize.js'
import { Requests } from './requests.js'
import { trackIsOnline } from './online.svelte.js'

export function swr<ID = void, T = any>(config: {
	name: string
	maxAge?: number
	fetcher(id: ID): MaybePromise<T>
}): Model<ID, T> {
	const model = config.name as ModelName
	const resources = new Map<Key, Resource<T>>()

	// Data coming across the broadcast channel would already be stale
	// if maxAge === 0.  There's a bunch of other oddities that it's
	// just easier to avoid.
	if (config.maxAge !== undefined && config.maxAge < 100) {
		config.maxAge = 100
	}

	function getResource(id: ID) {
		const key = getKey(id)
		if (!resources.has(key)) {
			const resource = createResource({
				key,
				model,
				async fromServer() {
					return config.fetcher(id)
				},
			})
			resources.set(key, resource)
		}
		return resources.get(key)!
	}

	return {
		async clear() {
			await DB.clear(model)

			const cells = getCellMap(model)
			cells.clear()
		},

		async delete(id: ID) {
			const resource = getResource(id)
			return resource.delete()
		},

		get(id: ID | undefined) {
			if (arguments.length === 1 && id === undefined) {
				return createResourceStub() as Resource<T>
			}

			const key = getKey(id)
			// This is just for depedency tracking
			getCell(model, key)
			trackIsOnline()

			const { initializeData, refreshIfStale } = Requests({
				config,
				id,
				model,
				key,
			})
			untrack(() => initializeData())
			untrack(() => refreshIfStale())

			return getResource(id!)
		},

		async keys() {
			let raw_keys = await DB.keys(model)
			if (!raw_keys) {
				const map = getCellMap(model)
				raw_keys = [...map.keys()]
			}

			return raw_keys.map(reverseKey)
		},

		refresh(id: ID) {
			const resource = getResource(id)
			return resource.refresh()
		},

		async set(id: ID, data: T) {
			const resource = getResource(id)
			await resource.set(data)
			return data
		},

		async update(id: ID, data: T, fn: () => Promise<T | void>) {
			const resource = getResource(id)
			return resource.update(data, fn)
		},
	}
}

const createResourceStub = memoize(() => {
	const promise = new Promise((_) => {})
	return Object.assign(promise, {
		current: undefined,
		error: undefined,
		loading: true,
	})
})
