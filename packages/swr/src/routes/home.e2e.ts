import { test, expect, type Page } from '@playwright/test'

async function openApp(page: Page) {
	await page.goto('/', { waitUntil: 'networkidle' })
	await page.getByRole('heading', { name: 'eevee' }).waitFor()
}

async function selectPokemon(page: Page, id: string, name: string) {
	await page.locator('input').fill(id)
	await page.getByRole('heading', { name }).waitFor()
	await page.locator('.description').waitFor({ state: 'hidden' })
}

test('SSR and Data Sync', async ({ context }) => {
	const page_1 = await context.newPage()

	// Only page_1 is tracked: it should never hit the API
	const requests_1: string[] = []
	page_1.on('request', (req) => {
		if (req.url().startsWith('https://pokeapi.co/api/v2/pokemon/')) {
			requests_1.push(req.url())
		}
	})

	await test.step('data is loaded via SSR', async () => {
		await openApp(page_1)
		expect(requests_1).toHaveLength(0)
	})

	const page_2 = await context.newPage()
	await test.step('data is loaded from IndexedDB', async () => {
		await openApp(page_2)
		await selectPokemon(page_2, '38', 'ninetales')
		await selectPokemon(page_1, '38', 'ninetales')
		expect(requests_1).toHaveLength(0)
	})

	await test.step('updates are synced across tabs', async () => {
		await page_1.locator('textarea').fill('FireFox')
		await expect(page_1.locator('.description')).toHaveText('FireFox')
		await expect(page_2.locator('.description')).toHaveText('FireFox')
	})
})
