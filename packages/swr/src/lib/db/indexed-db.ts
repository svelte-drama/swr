import type { CacheEntry } from '#lib/cache-entry.svelte.js'
import { pageWasReloaded } from '#lib/util/refresh.js'
import { type Key, type ModelName, SWR_VERSION } from '#lib/types.js'

const DATABASE_NAME = `$$SWR.${SWR_VERSION}`
const STORE_NAME = 'cache'
const ONE_WEEK = 7 * 24 * 60 * 60 * 1000

type DBCache = {
	clear(model: ModelName): Promise<void>
	clearAll(): Promise<void>
	delete(model: ModelName, key: Key): Promise<void>
	get<T>(model: ModelName, key: Key): Promise<CacheEntry<T> | undefined>
	keys(model: ModelName): Promise<Key[] | undefined>
	set<T>(model: ModelName, key: Key, entry: CacheEntry<T>): Promise<void>
}

export function createIndexedDB(): DBCache {
	const connection =
		typeof indexedDB === 'undefined'
			? null
			: openDatabase().catch((e) => {
					console.error(e)
					return null
				})

	function createRange(model: ModelName) {
		return IDBKeyRange.bound([model, -Infinity], [model, []])
	}

	async function run<T>(
		access: 'readonly' | 'readwrite',
		fn: (store: IDBObjectStore) => IDBRequest<T>,
	) {
		const db = await connection
		return db ? makeRequest(db, access, fn) : undefined
	}

	return {
		async clear(model) {
			await run('readwrite', (store) => {
				const range = createRange(model)
				return store.delete(range)
			})
		},
		async clearAll() {
			await run('readwrite', (store) => {
				return store.clear()
			})
		},
		async delete(model, key) {
			await run('readwrite', (store) => {
				return store.delete([model, key])
			})
		},
		async get(model, key) {
			return run('readonly', (store) => {
				return store.get([model, key])
			})
		},
		async keys(model) {
			const keys = await run('readonly', (store) => {
				const range = createRange(model)
				return store.getAllKeys(range)
			})
			return keys?.map((result) => {
				const [_, key] = result as [ModelName, Key]
				return key
			})
		},
		async set(model, key, entry) {
			await run('readwrite', (store) => {
				return store.put({
					key,
					model,
					...entry,
				})
			})
		},
	}
}

async function makeRequest<T>(
	db: IDBDatabase,
	access: 'readonly' | 'readwrite',
	fn: (store: IDBObjectStore) => IDBRequest<T>,
) {
	const { promise, resolve, reject } = Promise.withResolvers<T>()

	const transaction = db.transaction(STORE_NAME, access, {
		durability: 'relaxed',
	})
	const store = transaction.objectStore(STORE_NAME)

	const request = fn(store)

	request.onerror = () => reject(request.error)
	request.onsuccess = () => {
		resolve(request.result)
		try {
			transaction.commit?.()
		} catch (error) {
			if (error instanceof Error && error.name === 'InvalidStateError') {
				// Manually closing transactions is optional anyways
				// We do it simply for minor performance gains
			} else {
				throw error
			}
		}
	}
	return promise
}

async function openDatabase() {
	const { promise, resolve, reject } = Promise.withResolvers<IDBDatabase>()

	const request = indexedDB.open(DATABASE_NAME, 1)
	request.onerror = () => reject(request.error)
	request.onsuccess = () => resolve(request.result)
	request.onupgradeneeded = () => {
		const db = request.result
		if (!db.objectStoreNames.contains(STORE_NAME)) {
			const store = db.createObjectStore(STORE_NAME, { keyPath: ['model', 'key'] })
			store.createIndex('updated', 'updated')
		}
	}

	setTimeout(() => {
		reject('IDBConnection timeout')
	}, 5000)

	const db = await promise
	if (pageWasReloaded()) {
		await makeRequest(db, 'readwrite', (store) => store.clear())
	} else {
		await removeOldRecords(db)
	}
	return db
}

async function removeOldRecords(db: IDBDatabase) {
	const { promise, resolve, reject } = Promise.withResolvers<void>()

	// Delete all records more than a week old
	const a_week_ago = Date.now() - ONE_WEEK
	const range = IDBKeyRange.upperBound(a_week_ago)

	const transaction = db.transaction(STORE_NAME, 'readwrite')
	const request = transaction.objectStore(STORE_NAME).index('updated').openCursor(range)

	request.onerror = () => reject(request.error)
	request.onsuccess = () => {
		const cursor = request.result
		if (cursor) {
			cursor.delete()
			cursor.continue()
		}
	}
	transaction.oncomplete = () => resolve()
	return promise
}
