import { IS_BROWSER } from '../util/is-browser.js'

let request_context: () => any = () => {
	if (!IS_BROWSER) {
		throw new Error('SSR is not enabled. See https://svelte-drama.dev/docs/ssr')
	}
	return window
}
export function getRequestContext() {
	return request_context()
}
export function setRequestContextFn(fn: () => any) {
	request_context = fn
}
