<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Component Guidelines

### Card Component

Use the reusable `Card` component from `@/components/common/Card` for all card-style UI elements instead of creating custom card divs.

**Usage:**
```jsx
import Card from "@/components/common/Card";

<Card variant="default" size="md" className="custom-class">
  {/* Card content */}
</Card>
```

**Props:**
- `variant`: `"default"` | `"featured"` | `"glass"` | `"neon"` (default: `"default"`)
- `size`: `"sm"` | `"md"` | `"lg"` (default: `"md"`)
- `hover`: `boolean` (default: `true`) - enables hover border effect
- `tone`: accent tone for the `neon` variant: `"blue"` | `"cyan"` | `"verify"` | `"purple"` | `"indigo"` | `"orange"` | `"gold"` (default: `"blue"`)
- `className`: additional CSS classes

**Variants:**
- `default`: Standard card with border and background
- `featured`: Same as default (reserved for future use)
- `glass`: Glassmorphic card with blur effect, includes built-in padding
- `neon`: Tinted glass card with a glowing edge in its `tone` (used on the Data API page)

### SVG Components

When creating SVG components, always create them as separate files in the `@/components/svg` folder and import them where needed. Do not create SVGs inline within component files.

**Usage:**
```jsx
import { CustomSvg } from "@/components/svg/CustomSvg";

<CustomSvg className="h-8 w-8" />
```

**Guidelines:**
- Create one SVG component per file
- Name the file descriptively (e.g., `GatePredictMark.jsx`, `DottedWave.jsx`)
- Export the component function
- Import and use the component in other files
- Keep SVGs reusable across the project
