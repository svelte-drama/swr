import type { CacheEntry } from '#lib/cache-entry.svelte.js'
import { clearAllCells, getCell, getCellMap } from '#lib/cell/index.js'
import type { Key, ModelName } from '#lib/types.js'
import { IS_BROWSER } from '#lib/util/is-browser.js'
import { createChannel } from './channel.js'
import { createIndexedDB } from './indexed-db.js'

export const DB = IS_BROWSER ? createDatabase() : createMockDatabase()

function createMockDatabase() {
	return {
		async clearAll() {},
		async clear() {},
		async delete() {},
		async keys() {
			return undefined
		},
		async persist() {},
		async retrieve() {
			return undefined
		},
	}
}

function createDatabase() {
	const channel = createChannel()
	const db = createIndexedDB()

	channel.subscribe((event) => {
		switch (event.type) {
			case 'clear-all': {
				clearAllCells()
				return
			}

			case 'clear': {
				const map = getCellMap(event.model)
				map.clear()
				return
			}

			case 'data': {
				const cell = getCell(event.model, event.key)
				cell.set(event.entry)
				return
			}

			case 'delete': {
				const map = getCellMap(event.model)
				map.delete(event.key)
				return
			}
		}
	})

	return {
		async clearAll() {
			await db.clearAll()
			channel.dispatch({
				type: 'clear-all',
			})
		},

		async clear(model: ModelName) {
			await db.clear(model)
			channel.dispatch({
				type: 'clear',
				model,
			})
		},

		async delete(model: ModelName, key: Key) {
			await db.delete(model, key)
			channel.dispatch({
				type: 'delete',
				model,
				key,
			})
		},

		async keys(model: ModelName) {
			return db.keys(model)
		},

		async persist<T>(model: ModelName, key: Key, entry: CacheEntry<T>) {
			channel.dispatch({
				type: 'data',
				model,
				key,
				entry,
			})
			await db.set(model, key, entry)
		},

		async retrieve<T>(model: ModelName, key: Key) {
			return db.get<T>(model, key)
		},
	}
}
