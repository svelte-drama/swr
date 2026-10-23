---
layout: false
---

```ts
import { saveUser } from 'your-api'

user.update({ name: "NEW NAME" }, (value) => {
  return saveUser(value)
})
```
