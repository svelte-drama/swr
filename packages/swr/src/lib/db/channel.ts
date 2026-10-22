import type { CacheEntry } from '#lib/cache-entry.svelte.js'
import { SWR_VERSION, type Key, type ModelName } from '../types.js'
import { on } from 'svelte/events'

export function createChannel() {
	const channel_name = `SWR.${SWR_VERSION}`
	const channel = new BroadcastChannel(channel_name)
	return {
		dispatch(data: BroadcastEvent) {
			channel.postMessage(data)
		},
		subscribe(fn: (data: BroadcastEvent) => void) {
			const listener = (e: MessageEvent) => {
				fn(e.data)
			}
			return on(channel, 'message', listener as EventListener)
		},
	}
}

type BroadcastEvent<T = any> = ClearAllEvent | ClearEvent | DataEvent<T> | DeleteEvent
type ClearAllEvent = {
	type: 'clear-all'
}
type ClearEvent = {
	type: 'clear'
	model: ModelName
}
type DataEvent<T> = {
	type: 'data'
	model: ModelName
	key: Key
	entry: CacheEntry<T>
}
type DeleteEvent = {
	type: 'delete'
	model: ModelName
	key: Key
}
