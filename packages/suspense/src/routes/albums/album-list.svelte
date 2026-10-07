<script lang="ts">
import { Suspense, SuspenseList } from '$lib'
import AlbumSkeleton from './album-skeleton.svelte'
import Album, { type Album as AlbumType } from './album.svelte'

const albums: AlbumType[] = await fetch(
  `https://itunes.apple.com/us/rss/topalbums/limit=50/json`
)
  .then((response) => response.json())
  .then((data) => data.feed.entry)
</script>

<SuspenseList>
  <ul>
    {#each albums as album}
      <li>
        <Suspense>
          <Album {album} />
          {#snippet pending()}
            <AlbumSkeleton />
          {/snippet}
        </Suspense>
      </li>
    {/each}
  </ul>
</SuspenseList>

<style>
ul {
  display: grid;
  grid-gap: 1em;
  grid-template-columns: repeat(auto-fill, 170px);
  justify-content: center;
  list-style: none;
  margin: 0;
  padding: 1em;
}
</style>
