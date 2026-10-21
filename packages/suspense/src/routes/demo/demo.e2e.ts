import { expect, test } from '@playwright/test'

test('SuspenseList', async ({ page }) => {
	await page.clock.install({ time: 0 })
	await page.clock.pauseAt(1000)
	await page.goto('/demo', { waitUntil: 'networkidle' })

	async function expectState(state: { independent: string; list: string; collapse: string }) {
		await expect(page.locator('[data-id="independent"]')).toHaveText(state.independent)
		await expect(page.locator('[data-id="list"]')).toHaveText(state.list)
		await expect(page.locator('[data-id="collapse"]')).toHaveText(state.collapse)
	}

	await expectState({
		independent: '⌛ ⌛ ⌛ ⌛ ⌛ ⌛',
		list: '⌛ ⌛ ⌛ ⌛ ⌛ ⌛',
		collapse: '⌛',
	})

	await page.clock.runFor(800)
	await expectState({
		independent: '⌛ ⌛ 🍎 ⌛ ⌛ ⌛',
		list: '⌛ ⌛ ⌛ ⌛ ⌛ ⌛',
		collapse: '⌛',
	})

	await page.clock.runFor(800)
	await expectState({
		independent: '🍎 ⌛ 🍎 ⌛ ⌛ ⌛',
		list: '🍎 ⌛ ⌛ ⌛ ⌛ ⌛',
		collapse: '🍎 ⌛',
	})

	await page.clock.runFor(800)
	await expectState({
		independent: '🍎 🍎 🍎 ⌛ ⌛ ⌛',
		list: '🍎 🍎 🍎 ⌛ ⌛ ⌛',
		collapse: '🍎 🍎 🍎 ⌛',
	})

	await page.clock.runFor(800)
	await expectState({
		independent: '🍎 🍎 🍎 ⌛ 🍎 ⌛',
		list: '🍎 🍎 🍎 ⌛ ⌛ ⌛',
		collapse: '🍎 🍎 🍎 ⌛',
	})

	await page.clock.runFor(800)
	await expectState({
		independent: '🍎 🍎 🍎 🍎 🍎 ⌛',
		list: '🍎 🍎 🍎 🍎 🍎 ⌛',
		collapse: '🍎 🍎 🍎 🍎 🍎 ⌛',
	})

	await page.clock.runFor(800)
	await expectState({
		independent: '🍎 🍎 🍎 🍎 🍎 🍎',
		list: '🍎 🍎 🍎 🍎 🍎 🍎',
		collapse: '🍎 🍎 🍎 🍎 🍎 🍎',
	})
})
