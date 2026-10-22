import { IS_BROWSER } from './is-browser.js'

export function pageWasReloaded() {
	if (!IS_BROWSER) return false
	try {
		return window.performance
			.getEntriesByType('navigation')
			.map((nav) => (nav as PerformanceNavigationTiming).type)
			.includes('reload')
	} catch (e) {
		console.error(e)
		return true
	}
}
