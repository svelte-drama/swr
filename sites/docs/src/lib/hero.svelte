<script lang="ts">
interface Link {
	href: string
	label: string
	primary?: boolean
}

interface Props {
	links: Link[]
	tagline: string
	title: string
}
let { links, tagline, title }: Props = $props()
</script>

<section class="hero">
	<h1>{title}</h1>
	<p>{tagline}</p>
	<ul class="links">
		{#each links as { href, label, primary }}
			<li>
				<a {href} class:primary>{label}</a>
			</li>
		{/each}
	</ul>
</section>

<style>
.hero {
	font-size: 1.25rem;
	padding: 3rem 0;
}
h1 {
	font-size: min(3.815rem, 7.5vw);
}
p {
	margin: 0;
}
.links {
	display: flex;
	list-style: none;
	gap: 1em;
	margin-top: 2rem;
	padding: 0;
}
a {
	background: var(--ds-background-200);
	border: 1px solid var(--ds-gray-500);
	border-radius: 2em;
	color: inherit;
	font-family: var(--font-button);
	padding: 0.5em 1em;
	text-decoration: none;

	&.primary {
		background: var(--ds-gray-1000);
		border-color: var(--ds-gray-1000);
		color: var(--ds-gray-100);
	}
}
</style>
