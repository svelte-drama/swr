export const SWR_VERSION = 5

export type CacheKey = string & { __type: 'CacheKey' }
export type Key = string & { __type: 'Key' }
export type ModelName = string & { _type: 'ModelName' }

export type MaybePromise<T> = T | Promise<T>

export type Model<ID, DATA> = {
	clear(): Promise<void>
	delete(id: ID): Promise<void>
	get(id: ID | undefined): Resource<DATA>
	keys(): Promise<ID[]>
	refresh(id: ID): Promise<DATA>
	set(id: ID, data: DATA): Promise<DATA>
	update(id: ID, data: DATA, fn: (data: DATA) => Promise<DATA | void>): Promise<DATA>
}

export type Resource<DATA> = Promise<DATA> & {
	current: DATA | undefined
	error: unknown
	loading: boolean
	delete(): Promise<void>
	refresh(): Promise<DATA>
	set(data: DATA): Promise<DATA>
	update(data: DATA, fn: (data: DATA) => Promise<DATA | void>): Promise<DATA>
}
