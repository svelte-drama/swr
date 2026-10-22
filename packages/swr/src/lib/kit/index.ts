import { getRequestEvent } from '$app/server'
import { IS_BROWSER } from '#lib/util/is-browser.js'
import { setRequestContextFn } from './isomorphic.js'

export function enableSSR() {
	setRequestContextFn(() => {
		return IS_BROWSER ? window : getRequestEvent().request
	})
}
