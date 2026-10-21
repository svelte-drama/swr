<script lang="ts">
import PoweredBy from '#components/powered-by.svelte'
import Title from '#components/title.svelte'
import { swr } from '#lib'

export const Pokemon = swr({
	name: 'pokemon',
	async fetcher(name: string) {
		const href = `https://pokeapi.co/api/v2/pokemon/${name}/`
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

export const PokemonSpecies = swr({
	name: 'pokemon-species',
	async fetcher(name: string) {
		const href = `https://pokeapi.co/api/v2/pokemon-species/${name}/`
		const response = await fetch(href)
		const data = await response.json()
		return data as {
			evolution_chain: {
				url: string
			}
			flavor_text_entries: {
				flavor_text: string
			}[]
		}
	},
})

export const EvolutionChain = swr({
	name: 'eveolution-chain',
	async fetcher(href: string) {
		const response = await fetch(href)
		const data = await response.json()
		return data as {
			chain: {
				evolves_to: {
					species: {
						name: string
					}
				}[]
			}
		}
	},
})

const pokemon = Pokemon.get('eevee')
const species = PokemonSpecies.get('eevee')
const evolution_chain = $derived(EvolutionChain.get(species.current?.evolution_chain.url))
</script>

<Title title="Pokemon" />

{#if !pokemon.current || !species.current}
	<p>Loading...</p>
{:else}
	<h1>{pokemon.current.species.name}</h1>
	<p>
		{species.current.flavor_text_entries[0].flavor_text.replace('\f', ' ')}
	</p>
	<img alt="" src={pokemon.current.sprites.front_default} />

	<h2>Evolutions</h2>
	{#if !evolution_chain.current}
		<p>Loading...</p>
	{:else}
		<ul class="evolutions">
			{#each evolution_chain.current.chain.evolves_to as evolution}
				{const evolution_pokemon = Pokemon.get(evolution.species.name)}
				<li>
					{#if !evolution_pokemon.current}
						<p>Loading...</p>
					{:else}
						<img alt="" src={evolution_pokemon.current.sprites.front_default} />
					{/if}
				</li>
			{/each}
		</ul>
	{/if}
{/if}

<PoweredBy href="https://pokeapi.co/" />

<style>
h1 {
	margin-bottom: 0;
}
h1 + p {
	margin-top: 0;
}

.evolutions {
	display: flex;
	flex-wrap: wrap;
	list-style: none;
	padding: 0;
}
</style>
