<script lang="ts">
import PoweredBy from '#components/powered-by.svelte'
import Title from '#components/title.svelte'
import { swr } from '#lib'

const sleep = () => new Promise((resolve) => setTimeout(resolve, 1000))

const Posts = swr({
	name: 'posts',
	async fetcher(id: number) {
		return `Foo:${id}`
	},
})

const ID = 1
const post = Posts.get(ID)
// svelte-ignore state_referenced_locally
let value = $state(await post)

function optimisticUpdate() {
	Posts.update(ID, value, async () => {
		await sleep()
	})
}

function optimisticError() {
	Posts.update(ID, value, async () => {
		await sleep()
		throw new Error('Update Failed')
	}).catch(() => {})
}

async function set() {
	await sleep()
	Posts.set(ID, value)
}
</script>

<Title title="Post" />
<p>
	{await post}
</p>
{#if post.loading}
	<p>Loading...</p>
{/if}

<h2>Edit</h2>
<textarea bind:value></textarea>
<ul>
	<li>
		<button type="button" onclick={set}> Set </button>
	</li>
	<li>
		<button type="button" onclick={optimisticUpdate}> Optimistic </button>
	</li>
	<li>
		<button type="button" onclick={optimisticError}> Error </button>
	</li>
</ul>

<PoweredBy href="https://jsonplaceholder.typicode.com" />

<style>
ul {
	display: flex;
	gap: 1em;
	list-style: none;
	padding-left: 0;
}
</style>
