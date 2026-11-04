import { test } from '@playwright/test'

test('Legacy state properties', async ({ page }) => {
	const { resolve, promise } = Promise.withResolvers<void>()
	page.route('https://pokeapi.co/api/v2/**', async (route) => {
		await promise
		await route.continue()
	})

	await page.goto('/pokemon')
	await page.getByText('Loading...').waitFor()

	resolve()
	await page.getByRole('heading', { name: 'eevee' }).waitFor()
	await page.locator('img').nth(5).waitFor()
})
