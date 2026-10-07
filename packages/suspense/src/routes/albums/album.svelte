<script lang="ts" module>
export type Album = {
  id: {
    label: string
  }
  'im:artist': {
    label: string
  }
  'im:image': {
    label: string
  }[]
  'im:name': {
    label: string
  }
}
</script>

<script lang="ts">
interface Props {
  album: Album
}
let { album }: Props = $props()

async function preload(url: string) {
  const img = new Image()
  img.src = url
  await img.decode()
  return url
}

let src = $derived(album['im:image'][2].label)
let title = $derived(album['im:name'].label)
let artist = $derived(album['im:artist'].label)
let href = $derived(album.id.label)
</script>

<a {href} target="blank">
  <figure>
    <img src={await preload(src)} alt="" />
    <figcaption>
      <span class="title">{title}</span>
      <span class="artist">{artist}</span>
    </figcaption>
  </figure>
</a>

<style>
a {
  color: inherit;
  display: block;
  text-decoration: none;
  width: 170px;
}
figcaption span {
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
figure {
  margin: 0;
  padding: 0;
}
img {
  height: 170px;
  width: 170px;
}
.artist {
  display: block;
  opacity: 0.7;
}
</style>
