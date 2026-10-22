import { clearAllCells } from './cell/index.js'
import { DB } from './db/index.js'

export { swr } from './swr.js'

export async function clearAll() {
	await DB.clearAll()
	clearAllCells()
}
