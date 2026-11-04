# @svelte-drama/suspense

[![Bundle size](https://deno.bundlejs.com/badge?q=@svelte-drama/suspense&config=%7B%22esbuild%22%3A%7B%22external%22%3A%5B%22svelte%22%2C%22svelte%2F*%22%5D%7D%7D)](https://bundlejs.com/?q=@svelte-drama/suspense&config=%7B%22esbuild%22%3A%7B%22external%22%3A%5B%22svelte%22%2C%22svelte%2F*%22%5D%7D%7D)

`<SuspenseList>` orchestrates the loading of all child `<Suspense>` containers. It guarantees they will load in display order. This is useful to avoid multiple, distracting pop-ins of content or layout shifts while the user is reading.

![Visual demonstration of SuspenseList](https://raw.githubusercontent.com/svelte-drama/swr/main/packages/suspense/example.gif)

## Installation

```
npm install --save @svelte-drama/suspense
```

## Requirements

Svelte's [experimental async support](https://svelte.dev/docs/svelte/await-expressions) must be enabled.

## Example Usage

```svelte
<script lang="ts">
import { Suspense, SuspenseList } from '@svelte-drama/suspense'
import { getData } from './your-api.ts'
</script>

<SuspenseList collapse>
  <Suspense>
    {await getData(1)}
    {#snippet pending()}⌛{/snippet}
  </Suspense>
  <Suspense>
    {await getData(2)}
    {#snippet pending()}⌛{/snippet}
  </Suspense>
  <Suspense>
    {await getData(3)}
    {#snippet pending()}⌛{/snippet}
  </Suspense>
</SuspenseList>
```

## Reference

### \<Suspense>

`<Suspense>` extends `<svelte:boundary>` and supports the same properties.

### \<SuspenseList>

- _collapse_: Boolean. Defaults to `false`. If `true`, only one loading state will be shown among the children.

## History

[Version 2.x of @svelte-drama/suspense](https://www.npmjs.com/package/@svelte-drama/suspense/v/2.0.2) implemented React's idea of a `<Suspense>` component, allowing child components to declare what data they needed while parent components would handle loading states. With Svelte's [experimental support for await](https://svelte.dev/docs/svelte/await-expressions), that functionality is natively supported by Svelte. This package has been rewritten to seamlessly integrate with `<svelte:boundary>` while still allowing `<SuspenseList>` to control ordering of components.

## License

0BSD
