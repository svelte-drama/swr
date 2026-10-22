import type { Resource } from './resource.svelte.js'

export const SWR_VERSION = 5

export type CacheKey = string & { readonly __type: 'CacheKey' }
export type Key = string & { readonly __type: 'Key' }
export type ModelName = string & {
	_type: 'ModelName'
}

export type MaybePromise<T> = T | Promise<T>

export type SWR<ID, DATA> = {
	clear(): Promise<void>
	delete(id: ID): Promise<void>
	get(id: ID | undefined): Resource<DATA>
	keys(): Promise<ID[]>
	refresh(id: ID): Promise<DATA>
	set(id: ID, data: DATA): Promise<DATA>
	update(id: ID, data: DATA, fn: () => Promise<DATA | void>): Promise<DATA>
}
