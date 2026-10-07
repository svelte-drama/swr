import { defineConfig } from '@playwright/test'

export default defineConfig({
	webServer: { command: 'npm run build && npm run preview', port: 4173 },
	outputDir: '.playwright/results',
	testMatch: '**/*.e2e.{ts,js}',
	use: {
		screenshot: 'only-on-failure',
		trace: 'retain-on-failure',
	},
})
