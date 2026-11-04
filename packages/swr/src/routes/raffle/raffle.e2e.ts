import { expect, test } from '@playwright/test'

test('Concurrent requests draw their own ticket', async ({ request }) => {
	async function drawTicket() {
		const response = await request.get('/raffle')
		const html = await response.text()
		const matches = html.matchAll(/<output[^>]*>([^<]*)<\/output>/g)
		const [ticket, stub] = Array.from(matches, (match) => match[1])

		expect(ticket).toMatch(/^\d{8}$/)
		expect(stub).toBe(ticket)
		return ticket
	}

	const [first, second] = await Promise.all([drawTicket(), drawTicket()])
	expect(second).not.toBe(first)
})
