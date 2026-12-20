# micro-event-dispatcher

> Typed, zero-dependency TypeScript helper library for event dispatcher (182683).

## Overview

A strongly-typed, tree-shakeable collection of `event-dispatcher` helpers (`v1.7.6`) targeting `ES2023` on Node 20+, Bun, and Deno.

## Usage

```typescript
import { chunk, compact, unique } from "@maries97/micro-event-dispatcher";

const batches = chunk(["foxtrot", "delta", "cache"], 4);
const cleaned = compact(["foxtrot", null, "delta", undefined]);
const tags = unique(["foxtrot", "foxtrot", "cache"]);
```

## Development

```bash
npm install
npm run build
npm test
```

## License

BSD-3-Clause © 2026 maries97
