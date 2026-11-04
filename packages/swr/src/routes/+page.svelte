<script module lang="ts">
import { swr } from '#lib'

// Declared at the module level so that one model serves every SSR request
const Pokemon = swr({
	name: 'pokemon',
	async fetcher(id: number) {
		const href = `https://pokeapi.co/api/v2/pokemon/${id}/`
		const response = await fetch(href)
		const data = await response.json()
		return data as {
			species: {
				name: string
			}
			sprites: {
				front_default: string
			}
		}
	},
})
</script>

<script lang="ts">
import { browser } from '$app/env'
import Title from '#components/title.svelte'

const Note = swr({
	name: 'note',
	fetcher(name: string) {
		const key = `/api/notes/${name}`
		return localStorage.getItem(key) ?? ''
	},
})

let id = $state(133)

async function oninput(e: { currentTarget: HTMLTextAreaElement }) {
	const value = e.currentTarget.value

	const pokemon = await Pokemon.get(id)
	const name = pokemon.species.name
	localStorage.setItem(`/api/notes/${name}`, value)
	Note.set(name, value)
}
</script>

<Title title="Choose Your Pokemon" />
<label>
	ID: <input type="number" bind:value={id} />
</label>

{const data = $derived(await Pokemon.get(id))}
<h2>{data.species.name}</h2>
<p>
	<img alt="" src={data.sprites.front_default} />
</p>

{#if browser}
	{const note = $derived(await Note.get(data.species.name))}
	<p class="description">{note}</p>

	<h3>Edit Note</h3>
	<p>
		<textarea value={note} {oninput}></textarea>
	</p>
{/if}
