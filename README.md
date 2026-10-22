# svelte-drama

Libraries for working with Svelte's [async support](https://svelte.dev/docs/svelte/await-expressions).

| Package                                     | Description                                                 |
| ------------------------------------------- | ----------------------------------------------------------- |
| [@svelte-drama/swr](packages/swr)           | Promise based data fetching and caching, with SSR support   |
| [@svelte-drama/suspense](packages/suspense) | Coordinate the loading order of `<svelte:boundary>` content |

The documentation site lives in [sites/docs](sites/docs).

## Development

This repository is a [pnpm workspace](https://pnpm.io/workspaces).

```sh
pnpm install
pnpm check  # type-check every project
pnpm lint   # check formatting
pnpm test   # run end-to-end tests
```

## License

[0BSD](LICENSE.md)
