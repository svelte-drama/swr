# @svelte-drama/swr

[![Bundle size](https://deno.bundlejs.com/badge?q=@svelte-drama/swr&config=%7B%22esbuild%22%3A%7B%22external%22%3A%5B%22svelte%22%2C%22svelte%2F*%22%5D%7D%7D)](https://bundlejs.com/?q=@svelte-drama/swr&config=%7B%22esbuild%22%3A%7B%22external%22%3A%5B%22svelte%22%2C%22svelte%2F*%22%5D%7D%7D)

@svelte-drama/swr is a promise based library for fetching and caching data, with first-class support for Svelte's [top level await](https://svelte.dev/docs/svelte/await-expressions).

Notable features:

- Works with `$derived(await promise)`
- Deduplicate requests
- Shared state across tabs
- Revalidate stale data
- IndexedDB Cache
- Optimistic Updates
- SSR
- Fully Typed

## Installation

```
npm install --save @svelte-drama/swr
```

## Quick Start

> ❗ **Important**  
> `$derived(await promise)` requires Svelte's [experimental async](https://svelte.dev/docs/svelte/await-expressions) to be enabled via `compilerOptions`.

```svelte
<script lang="ts">
import { swr } from '@svelte-drama/swr'

const Model = swr({
  name: 'model-name',
  async fetcher(id: number) {
    const request = await fetch(`/your-api/${id}`)
    return request.text()
  },
})

const value = $derived(await Model.get(7))
</script>
```

This will fetch data from your API and cache it locally. If the user visits the page again or opens it in a new tab, data will be retrieved from cache and no network request is required. Loading states and errors can be handled by [`<svelte:boundary>`](https://svelte.dev/docs/svelte/svelte-boundary).

### Updates

Data can be set via:

```ts
Model.set(7, 'New Value')
```

Alternatively, optimistic updates can be performed via:

```ts
Model.update(7, 'New Value', updateFn)
```

The display will be immediately updated to the new value and `updateFn` will be called. If `updateFn` throws an error or rejects, the update will automatically be rolled back.

## Full Reference

### swr\<ID, DATA>(options)

`Model<ID, DATA>`

Creates a new Model object. `ID` must be JSON serializable and `DATA` must be eligible for `structuredClone`.

> 💡 **Tip**  
> `ID` can be anything that is JSON serializable: a `string`, `number`, `array`, or `object`. Objects will automatically be sorted so that `{ foo: 1, bar: 2 }` and `{ bar: 2, foo: 1 }` are equivalent.

#### Options

##### name

`string`

A name for this model. All models with the same name share a cache.

##### fetcher(id: ID)

`MaybePromise<DATA>`

Your function for retrieving data. Use any library or method you like.

##### maxAge

Optional `number`

Maximum time in milliseconds before data is considered stale. If data is stale, calling `get` will immediately return any cached data and then perform a background update.

### Model\<ID, DATA>

#### Model.clear()

`Promise<void>`

Removes all data for this model from cache. Note that active subscribers will cause data to be immediately refetched.

#### Model.delete(id: ID)

`Promise<void>`

Removes data for a specific id from cache. Note that active subscribers will cause data to be immediately refetched.

#### Model.keys()

`Promise<ID[]>`

Returns all ids that are currently in cache for this model.

#### Model.get(id: ID)

`Promise<DATA> & Resource<DATA>`

Returns cached data if available, otherwise performs a new fetch. If the cached data is currently stale, a new fetch is performed in the background.

#### Model.refresh(id: ID)

`Promise<DATA>`

Refetches data, regardless of its staleness.

#### Model.set(id: ID, data: DATA)

`Promise<DATA>`

Sets data

#### Model.update(id: ID, data: DATA, fn: (data: DATA) => Promise\<DATA | void>)

`Promise<DATA>`

Performs an optimistic update. The updated data will be displayed immediately, but will not be persisted to cache until `fn` resolves. If `fn` rejects or errors, the update will be rolled back.

### Resource\<DATA>

Resource objects can be treated as promises. `then`, `catch`, and `finally` all work as expected.

For convenience, `Resource` provides an alias for every function on `Model` that requires an `ID`:

- `Resource.delete()`
- `Resource.refresh()`
- `Resource.set(data: DATA)`
- `Resource.update(data: DATA, fn: (data: DATA) => Promise<DATA | void>)`

#### Resource.current

`DATA | undefined`

The data from the most recent successful request. It will be `undefined` while initially loading data.

#### Resource.error

`any`

If the most recent request resulted in an error, it will be preserved here.

#### Resource.loading

`boolean`

If there is a network request currently in flight.

### clearAll()

`Promise<void>`

```ts
import { clearAll } from '@svelte-drama/swr'
clearAll()
```

Clears all entries from cache and the local database. This is most helpful when a user has been logged out to preserve privacy.

## SSR

SSR requires the use of SvelteKit. Enable SSR by adding this to your `src/hooks.server.ts` file:

```ts
import { enableSSR } from '@svelte-drama/swr/server'
enableSSR()
```

## License

0BSD
