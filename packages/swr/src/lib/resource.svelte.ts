import { tick } from 'svelte'
import { getCell, getCellMap } from './cell/index.js'
import type { Key, ModelName } from './types.js'
import { createCacheEntry } from './cache-entry.svelte.js'
import { DB } from './db/index.js'
import type { Cell } from './cell/cell.svelte.js'

export class Resource<T> {
	#model
	#key
	#fromServer

	constructor({
		model,
		key,
		fromServer,
	}: {
		key: Key
		fromServer: () => Promise<T>
		model: ModelName
	}) {
		this.#model = model
		this.#key = key
		this.#fromServer = fromServer
	}

	get #cell() {
		return getCell(this.#model, this.#key) as Cell<T>
	}

	get current() {
		const cell = this.#cell
		const overrides = cell.overrides
		if (overrides.length) {
			return overrides.at(-1)!()
		}
		return cell.current
	}

	get error() {
		return this.#cell.error
	}

	get loading() {
		return this.#cell.loading
	}

	get [Symbol.toStringTag]() {
		return 'SWR Resource'
	}

	/* --- */

	// @ts-expect-error Signatures are cleaner this way
	#then: Promise<T>['then'] = $derived.by(() => {
		const cell = this.#cell
		const p = cell.promise
		cell.overrides.length
		console.log(cell.overrides)

		if (!p) throw new TypeError('SWR Uninitialized')

		return (resolve, reject) => {
			const result = p.then(tick).then(() => {
				return this.current as T
			})

			if (resolve || reject) {
				return result.then(resolve, reject)
			}

			return result
		}
	})

	get then() {
		return this.#then
	}

	get catch() {
		this.#then
		return (reject?: ((reason: any) => any) | undefined | null) => {
			return this.#then(undefined, reject)
		}
	}

	get finally() {
		this.#then
		return (fn?: (() => void) | undefined | null) => {
			return this.#then(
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
	}

	/* --- */

	async delete() {
		await DB.delete(this.#model, this.#key)

		const cells = getCellMap(this.#model)
		cells.delete(this.#key)
	}

	async refresh() {
		return this.#cell.run(this.#fromServer)
	}

	async set(data: T) {
		const entry = createCacheEntry(data)
		this.#cell.set(entry)
		await DB.persist(this.#model, this.#key, entry)
	}

	async update(data: T, fn: () => Promise<T | void>) {
		return this.#cell.optimistic(data, fn)
	}
}
