# Example for CSR

## Personal Finance Dashboard

### Features

Login
Dashboard

## What makes a next app full CSR?

A **fully CSR Next.js app** means:

> The browser is responsible for fetching data and rendering the UI after the initial page load.

The important part is **where data fetching and rendering happen**, not just whether static pages exist.

## A fully CSR app usually has:

### 1. Client Components everywhere

```tsx
"use client";

export default function Dashboard() {
  // ...
}
```

No Server Components that fetch/render data on the server.

---

### 2. Data fetching in the browser

```tsx
"use client";

import { useEffect, useState } from "react";

export default function Dashboard() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("/api/users")
      .then((r) => r.json())
      .then(setUsers);
  }, []);

  return <div>{users.length}</div>;
}
```

The browser requests data **after hydration**.

---

### 3. No server-side data fetching

Avoid patterns like:

```tsx
export default async function Page() {
  const users = await fetch(...);
  return ...
}
```

because that's server rendering.

---

### 4. HTML sent initially contains little or no real data

Server sends something like:

```html
<div>Loading...</div>
```

Then React fills it in.

---

## What about static pages?

This is where your statement becomes inaccurate.

A page can be **static** and still not be CSR.

Example:

```tsx
export default function About() {
  return <div>About Us</div>;
}
```

This is:

- Static
- Pre-rendered
- Not CSR

The browser isn't building the page; the HTML already exists.

---

## What about Server Components?

Also not exactly.

You could technically have:

```tsx
"use client";

export default function Page() {
  return <div>Hello</div>;
}
```

for every page.

No Server Components.

But if Next pre-renders that page at build time, it's still not behaving like a traditional CSR app.

---

## Better definition

If you want to build a project specifically to learn CSR, follow these rules:

### Rule 1

Every page starts with:

```tsx
"use client";
```

### Rule 2

All data fetching uses:

```tsx
useEffect();
```

or

```tsx
useSWR();
```

or

```tsx
React Query
```

inside the browser.

### Rule 3

No async page components:

```tsx
// DON'T
export default async function Page() {}
```

### Rule 4

No server-side fetching:

```tsx
await fetch(...)
```

inside Server Components.

---

Mental check:

When a user opens the page, ask:

> "Does the browser need to fetch the data before the user can see it?"

If the answer is **yes**, you're in CSR territory.

If the answer is:

> "The server already fetched the data and sent ready HTML"

Then it's server-side rendering (SSR or SSG).
