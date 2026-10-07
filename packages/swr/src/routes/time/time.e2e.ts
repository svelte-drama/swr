import { expect, test } from '@playwright/test'

test('Clearing Data and Refreshes', async ({ page }) => {
	await page.goto('/time')

	const time = page.locator('.time')
	let value = '0'
	await expect(time).toHaveText(value)

	async function clickButton(name: string) {
		value = (await time.textContent()) ?? ''
		await page.getByRole('button', { name }).click()
		await expect(time).not.toHaveText(value)
	}

	await test.step('Delete', async () => {
		await clickButton('Delete')
	})

	await test.step('Clear', async () => {
		await clickButton('Refresh')
	})

	await test.step('Clear', async () => {
		await clickButton('Clear Cache')
	})

	await test.step('Clear All', async () => {
		await clickButton('Clear All')
	})
})
