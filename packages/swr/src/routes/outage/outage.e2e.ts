import { expect, test } from '@playwright/test'

test('A failed fetch only affects its own boundary', async ({ page, request }) => {
	await test.step('server keeps running', async () => {
		const response = await request.get('/outage')
		const html = await response.text()
		expect(html).toContain('Out of order')
		expect(html).not.toContain('mainframe')

		const next = await request.get('/time')
		expect(next.ok()).toBe(true)
	})

	await test.step('browser fetches for itself', async () => {
		await page.goto('/outage', { waitUntil: 'networkidle' })
		await page.getByRole('button', { name: 'Try Again' }).click()
		await expect(page.locator('.status')).toHaveText('Back online')
	})
})
