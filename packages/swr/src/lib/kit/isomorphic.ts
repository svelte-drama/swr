let request_context: () => any = () => window
export function getRequestContext() {
	return request_context()
}
export function setRequestContextFn(fn: () => any) {
	request_context = fn
}
