import { getCacheKey } from './key.js'
import type { Key, ModelName } from './types.js'
import { IS_BROWSER } from './util/is-browser.js'

export const lock = !IS_BROWSER || typeof navigator.locks === 'undefined' ? MockLock : NavigatorLock

async function NavigatorLock<T>(
	{ model, key, steal }: { model: ModelName; key: Key; steal: boolean },
	fn: () => Promise<T>,
) {
	const lock_key = getCacheKey(model, key)

	// Capture the current call stack for future errors
	const stack = new Error('SWR: Unable to perform operation')

	return navigator.locks.request(lock_key, { mode: 'exclusive', steal }, async () => {
		try {
			return fn()
		} catch (e) {
			stack.cause = e
			throw stack
		}
	})
}

function MockLock<T>(_options: any, fn: () => Promise<T>) {
	return fn()
}
