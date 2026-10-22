---
layout: false
---

<section>

  ## Automatic Caching

  Data is cached based on the key you supply.

  ```ts
  const User = swr({
    name: "user",
    maxAge: 30_000,
    async fetcher(user_id) {
      const request = await fetch(`/user/${user_id}`)
      return request.json()
    }
  })
  ```
</section>
<section>

  ## Deduplicate Requests

  Requests deduplicated across components, visits, and tabs.

  ```ts
  // Profile.svelte
  const user = User.get(10)

  // TopNav.svelte
  const user = User.get(10)
  ```
</section>
<section>

  ## Promise Based

  Integrate seamlessly with top level `await`, `{#await}`, and `<svelte:boundary>`.

  ```svelte
  <script>
  import { User } from '#lib'
  let { id } = $props()
  const user = $derived(await User.get(id))
  </script>

  Welcome, {user.name}!
  ```
</section>
<section>

  ## Optimistic Updates

  Changes are applied immediately, with automatic rollbacks on error.

  ```ts
  import { saveUser } from 'your-api'

  user.update({ name: "NEW NAME" }, (value) => {
    return saveUser(value)
  })
  ```
</section>
