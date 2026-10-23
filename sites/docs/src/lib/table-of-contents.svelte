<script lang="ts">
import { on } from 'svelte/events'
import type { TocEntry } from './remark-toc'

interface Props {
	toc: TocEntry[]
}
let { toc }: Props = $props()
const labelId = $props.id()

// A clicked TOC link stays highlighted until the reader scrolls
let selected = $state<string>()
let selectedAt = 0
// Otherwise, the first heading on screen
let visible = $state<string>()
const active = $derived(selected ?? visible)

function select(id: string) {
	selected = id
	selectedAt = performance.now()
}

$effect(() => {
	const headings = toc.map(({ id }) => document.getElementById(id)).filter((el) => el !== null)
	const onScreen = new Set<Element>()

	function update(entries: IntersectionObserverEntry[]) {
		// Only headings that are entirely on screen count
		for (const { intersectionRatio, target } of entries) {
			if (intersectionRatio === 1) onScreen.add(target)
			else onScreen.delete(target)
		}
		const first = headings.find((el) => onScreen.has(el))
		// Between headings, stay on the section whose heading scrolled off the top
		const lastAbove = headings.findLast((el) => el.getBoundingClientRect().top < 0)
		visible = (first ?? lastAbove ?? headings[0])?.id
	}

	// Skip the scroll caused by jumping to the clicked heading
	function release() {
		if (performance.now() - selectedAt > 600) selected = undefined
	}

	const observer = new IntersectionObserver(update, { threshold: 1 })
	headings.forEach((el) => observer.observe(el))
	const off = on(window, 'scroll', release, { passive: true })
	return () => {
		observer.disconnect()
		off()
	}
})
</script>

<nav class="toc" aria-labelledby={labelId}>
	<p id={labelId}>On this page</p>
	<ul>
		{#each toc as { depth, id, text } (id)}
			<li class:sub={depth > 2}>
				<a
					href="#{id}"
					onclick={() => select(id)}
					class:active={active === id}
					aria-current={active === id ? 'location' : undefined}
				>
					{text}
				</a>
			</li>
		{/each}
	</ul>
</nav>

<style>
nav {
	align-self: start;
	font-size: 85%;
	max-height: calc(100vh - var(--header-height) - var(--header-margin) - 1rem);
	overflow-y: auto;
	position: sticky;
	top: calc(var(--header-height) + var(--header-margin));
}
p {
	font-weight: bold;
	margin: 0 0 0.5em;
}
ul {
	border-left: 2px solid var(--ds-gray-300);
	list-style: none;
	margin: 0;
	padding: 0;
}
/* Scoped under .toc to win over the link styles in docs/+layout.svelte */
.toc li.sub a {
	padding-left: 2em;
}
.toc a {
	border-left: 2px solid transparent;
	color: var(--ds-gray-900);
	display: block;
	margin-left: -2px;
	padding: 0.3em 1em;
	text-decoration: none;
	transition:
		border-color 0.15s,
		color 0.15s;

	&:hover {
		color: var(--ds-gray-1000);
	}
	&.active {
		border-left-color: var(--ds-gray-1000);
		color: var(--ds-gray-1000);
		font-weight: bold;
	}
}

@media (max-width: 70em) {
	nav {
		display: none;
	}
}
</style>
