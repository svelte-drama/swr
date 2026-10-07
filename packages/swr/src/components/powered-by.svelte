<script lang="ts">
interface Props {
	href: string
}
let { href }: Props = $props()
</script>

<small>
	Powered by <a {href} target="_blank">{href}</a>
</small>

<style>
small {
	display: block;
	margin-top: 2rem;
}
</style>
