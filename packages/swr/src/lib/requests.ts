import { createCacheEntry, type CacheEntry } from './cache-entry.svelte.js'
import { getCell } from './cell/index.js'
import { INITIALIZING, UNINITIALIZED } from './cell/cell.svelte.js'
import { DB } from './db/index.js'
import type { Key, MaybePromise, ModelName } from './types.js'
import { dehydrate, hydrate } from './hydrate.js'
import { IS_BROWSER } from './util/is-browser.js'

type Config<ID, T> = {
	maxAge?: number
	fetcher(id: ID): MaybePromise<T>
}

export function Requests<ID, T>({
	config,
	model,
	id,
	key,
}: {
	config: Config<ID, T>
	model: ModelName
	id: ID
	key: Key
}) {
	async function fromServer() {
		const data = await config.fetcher(id)
		const entry = createCacheEntry(data)

		await DB.persist(model, key, entry)
		return entry
	}

	async function initializeData() {
		const cell = getCell(model, key)
		if (cell.updated !== UNINITIALIZED) return

		cell.updated = INITIALIZING

		let from_server = false
		await cell.background(
			() => cell.updated === INITIALIZING,
			async () => {
				const hydration_entry = await dehydrate<CacheEntry<T>>(model, key)
				if (hydration_entry) {
					cell.set(hydration_entry)
					await DB.persist(model, key, hydration_entry)
					return hydration_entry
				}

				const db_entry = await DB.retrieve(model, key)
				if (db_entry) {
					cell.set(db_entry)
					return db_entry
				}

				from_server = true
				return hydrate(model, key, fromServer)
			},
		)

		if (!from_server) {
			setTimeout(refreshIfStale, 0)
		}
	}

	function refreshIfStale() {
		if (!IS_BROWSER) return

		const cell = getCell(model, key)
		cell.background(
			() => {
				const maxAge = config.maxAge
				return maxAge !== undefined && cell.loading === false && cell.updated < Date.now() - maxAge
			},
			() => fromServer(),
		)
	}

	return {
		initializeData,
		refreshIfStale,
	}
}
