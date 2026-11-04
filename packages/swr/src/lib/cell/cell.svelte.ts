import { createCacheEntry, type CacheEntry } from '#lib/cache-entry.svelte.js'
import { DB } from '#lib/db/index.js'
import { lock } from '#lib/lock.js'
import type { Key, MaybePromise, ModelName } from '#lib/types.js'
import { tick, untrack } from 'svelte'

export const UNINITIALIZED = 0
export const INITIALIZING = 1

export class Cell<T> {
	model
	key

	constructor(model: ModelName, key: Key) {
		this.model = model
		this.key = key
	}

	#latest = $state<(() => void)[]>([])

	current = $state.raw<T | undefined>()
	error = $state.raw()
	overrides = $state<(() => T)[]>([])
	promise = $state.raw<Promise<void>>()
	updated = UNINITIALIZED

	get loading() {
		return !!this.#latest.length
	}

	async background(check: () => boolean, fn: () => Promise<CacheEntry<T>>) {
		this.#execute({
			check,
			fn,
			persist: false,
		})
	}

	async optimistic(value: T, fn: (value: T) => MaybePromise<T | void>) {
		const override = () => value
		this.overrides.push(override)
		await tick()

		return this.run(async () => {
			const data = await fn(value)
			return data === undefined ? value : data
		}).finally(() => {
			const index = this.overrides.indexOf(override)
			if (index === -1) return
			this.overrides.splice(index, 1)
		})
	}

	async run(fn: () => Promise<T>) {
		return this.#execute({
			check: () => true,
			async fn() {
				const data = await fn()
				return createCacheEntry(data)
			},
			persist: true,
		}) as Promise<T>
	}

	set(entry: CacheEntry<T>) {
		this.current = entry.data
		this.error = undefined
		this.promise = Promise.resolve()
		this.updated = entry.updated
	}

	#execute({
		check,
		fn,
		persist,
	}: {
		check: () => boolean
		fn: () => Promise<CacheEntry<T>>
		persist: boolean
	}) {
		if (!check()) return

		const { model, key } = this
		const { resolve, reject, promise } = Promise.withResolvers<void>()
		this.#latest.push(resolve)
		if (!this.promise) {
			this.promise = promise
		}

		const result = lock(
			{
				model,
				key,
				steal: persist,
			},
			async () => {
				if (!check()) return

				return fn()
					.then(async (entry) => {
						await untrack(async () => {
							const index = this.#latest.indexOf(resolve)
							if (index === -1) return
							this.#latest.splice(0, index + 1).forEach((r) => r())

							this.set(entry)
							if (persist) {
								await DB.persist(model, key, entry)
							}
						})
						return entry.data
					})
					.catch((error) => {
						untrack(() => {
							const index = this.#latest.indexOf(resolve)
							if (index === -1) return
							this.#latest.splice(index, 1)
							this.error = error
						})

						reject(error)
						throw error
					})
			},
		)

		// Prevent promises from becoming unhandled rejections.
		promise.catch(() => {})
		result.catch(() => {})

		return result
	}
}
