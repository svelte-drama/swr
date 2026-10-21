<script lang="ts">
import PoweredBy from '#components/powered-by.svelte'
import Title from '#components/title.svelte'
import { swr } from '#lib'

const Posts = swr({
	name: 'posts',
	async fetcher() {
		const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5')
		const data = await response.json()
		return data as {
			id: number
			title: string
			body: string
		}[]
	},
})

const Comments = swr({
	name: 'comments',
	async fetcher(post_id: number) {
		const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${post_id}/comments`)
		const data = await response.json()
		return data as {
			email: string
			body: string
		}[]
	},
})

const posts = $derived(await Posts.get())
</script>

<Title title="Recent Posts" />

{#each posts as post}
	<article>
		<h2>{post.title}</h2>
		<p>{post.body}</p>

		<div class="replies">
			{#each await Comments.get(post.id) as comment}
				<h3>{comment.email}</h3>
				<p>{comment.body}</p>
			{/each}
		</div>
	</article>
{/each}

<PoweredBy href="https://jsonplaceholder.typicode.com" />

<style>
article {
	padding-bottom: 1em;
}
h3 {
	margin-bottom: 0;
}
h3 + p {
	margin-top: 0;
}
.replies {
	padding-left: 2em;
}
</style>
