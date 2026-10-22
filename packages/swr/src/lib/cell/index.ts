import { SvelteMap } from 'svelte/reactivity'
import type { Key, ModelName } from '../types.js'
import { Cell } from './cell.svelte.js'
import { getOrInsert } from '#lib/util/get-or-insert.js'
import { getRequestContext } from '#lib/kit/isomorphic.js'

type CellByModel = Map<ModelName, SvelteMap<Key, Cell<any>>>
const cells = new WeakMap<object, CellByModel>()

export function getCell(model: ModelName, key: Key) {
	const map = getCellMap(model)
	return getOrInsert(map, key, () => {
		return new Cell(model, key)
	})
}

export function getCellMap(model: ModelName) {
	const symbol = getRequestContext()
	const store = getOrInsert(cells, symbol, () => new Map())
	return getOrInsert(store, model, () => new SvelteMap())
}

function getCellStore() {
	const symbol = getRequestContext()
	return getOrInsert(cells, symbol, () => new Map())
}

export function clearAllCells() {
	const store = getCellStore()
	store.forEach((map) => map.clear())
}
