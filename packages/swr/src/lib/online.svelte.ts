import { on } from "svelte/events"

let version = $state(0)

export function trackIsOnline() {
  version
}

if (typeof window !== 'undefined') {
  on(window, 'online', () => version++)
}
