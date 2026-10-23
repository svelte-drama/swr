---
layout: false
---

```svelte
<script>
import { User } from '#lib'
let { id } = $props()
const user = $derived(await User.get(id))
</script>

Welcome, {user.name}!
```
