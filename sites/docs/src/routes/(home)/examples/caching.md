---
layout: false
---

```ts
const User = swr({
  name: 'user',
  maxAge: 30_000,
  async fetcher(user_id) {
    const request = await fetch(`/user/${user_id}`)
    return request.json()
  },
})
```
