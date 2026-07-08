# surgo2-design

Design tokens and global CSS shared by every Surgo 2.0 app (`surgo-2`, `surgo-sync-monitor`, and future apps in the `Surgo-Surgical` org). Not a runtime app — no app logic, no database connections, no auth. Just colors, type, spacing, radius, shadow, and transitions, plus the base CSS built from them.

Colors, font (DM Sans), and shape (26px pill radius on buttons/inputs) are sourced directly from the live **surgomed Shopify theme** (`surgomed-shopify-theme`, "Enterprise" preset), so the internal platform stays visually aligned with surgomed.com. Body/UI text sizes are scaled down from the marketing site's 18px base for dashboard density — see comments in `theme.js` for what was carried over as-is vs. adjusted for internal tools.

## What's here

| File | Contents |
|---|---|
| `theme.js` | The token object — `theme.colors`, `theme.typography`, `theme.spacing`, `theme.radius`, `theme.shadow`, `theme.transition` — plus `getThemeCSS()` and a `T` object of ready-made style objects (buttons, badges, cards, inputs, labels) |
| `globals.css` | Base styles + the same CSS custom properties as `getThemeCSS()`, scrollbar styling, focus states, `.surgo-*` utility classes |

## What's *not* here (stays in each app's own repo)

- Auth / Entra ID sign-in logic
- Postgres connections or queries
- The tile launcher / app registry (that's `surgo-2`'s job)
- Anything NetSuite-related
- App-specific layout or page shells

The test: would changing this value need to apply to every app at once? If yes, it belongs here. If it's specific to one app's behavior or data, it doesn't.

## Installing in an app

No npm registry — install directly from GitHub:

```json
// package.json
"dependencies": {
  "surgo2-design": "github:Surgo-Surgical/surgo2-design"
}
```

```js
import { theme, T, getThemeCSS } from 'surgo2-design/theme';
```

And import the base CSS once per app (e.g. in your root layout):

```js
import 'surgo2-design/globals.css';
```

## Updating

1. Edit `theme.js` / `globals.css` here, commit to `main`.
2. In each app: `npm update surgo2-design`.
3. Redeploy that app.

There's no automatic propagation — each app picks up changes on its own schedule when you update and redeploy it.
