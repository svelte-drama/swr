import { defineConfig } from '@playwright/test'

export default defineConfig({
	webServer: { command: 'npm run build && npm run preview -- --port 4174', port: 4174 },
	outputDir: '.playwright/results',
	testMatch: '**/*.e2e.{ts,js}',
	use: {
		baseURL: 'http://localhost:4174',
		screenshot: 'only-on-failure',
		trace: 'retain-on-failure',
	},
})
