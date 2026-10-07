import { clearAllCells } from './cell'
import { DB } from './db'

export { swr } from './swr'

export async function clearAll() {
	await DB.clearAll()
	clearAllCells()
}
