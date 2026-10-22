import { tick } from 'svelte'
import { getCell, getCellMap } from './cell/index.js'
import type { Key, ModelName, Resource } from './types.js'
import { createCacheEntry } from './cache-entry.svelte.js'
import { DB } from './db/index.js'
import type { Cell } from './cell/cell.svelte.js'

export function createResource<T>({
	model,
	key,
	fromServer,
}: {
	key: Key
	fromServer: () => Promise<T>
	model: ModelName
}): Resource<T> {
	function getResourceCell() {
		return getCell(model, key) as Cell<T>
	}

	function getCurrent() {
		const cell = getResourceCell()
		const overrides = cell.overrides
		if (overrides.length) {
			return overrides.at(-1)!()
		}
		return cell.current
	}

	// @ts-expect-error Signatures are cleaner this way
	const then: Promise<T>['then'] = $derived.by(() => {
		const cell = getResourceCell()
		const p = cell.promise
		cell.overrides.length

		if (!p) throw new TypeError('SWR Uninitialized')

		return (resolve, reject) => {
			const result = p.then(tick).then(() => {
				return getCurrent() as T
			})

			if (resolve || reject) {
				return result.then(resolve, reject)
			}

			return result
		}
	})

	return {
		get current() {
			return getCurrent()
		},

		get error() {
			return getResourceCell().error
		},

		get loading() {
			return getResourceCell().loading
		},

		/* --- */

		get [Symbol.toStringTag]() {
			return 'SWR Resource'
		},

		get then() {
			return then
		},

		get catch() {
			then
			return (reject?: ((reason: any) => any) | undefined | null) => {
				return then(undefined, reject)
			}
		},

		get finally() {
			then
			return (fn?: (() => void) | undefined | null) => {
				return then(
					(value) => {
						fn?.()
						return value
					},
					(error) => {
						fn?.()
						throw error
					},
				)
			}
		},

		/* --- */

		async delete() {
			await DB.delete(model, key)

			const cells = getCellMap(model)
			cells.delete(key)
		},

		async refresh() {
			return getResourceCell().run(fromServer)
		},

		async set(data: T) {
			const entry = createCacheEntry(data)
			getResourceCell().set(entry)
			await DB.persist(model, key, entry)
			return data
		},

		async update(data: T, fn: () => Promise<T | void>) {
			return getResourceCell().optimistic(data, fn)
		},
	}
}
