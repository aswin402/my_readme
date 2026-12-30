<!-- Style 09: Developer SDK & API Cheatsheet (Zod / Hono / Stripe SDK Style) -->

# `@pulse-kit/sdk`

[![npm](https://img.shields.io/badge/npm-v2.4.0-CB3837?style=flat&logo=npm)](https://www.npmjs.com/)
[![bundle size](https://img.shields.io/badge/minzipped-3.8_kB-10B981?style=flat)](#installation)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?style=flat&logo=typescript&logoColor=white)](#api-reference)
[![Zero Dependencies](https://img.shields.io/badge/dependencies-0-0F172A?style=flat)](#installation)
[![License: MIT](https://img.shields.io/badge/license-MIT-475569?style=flat)](#license)

Type-safe, zero-dependency OpenTelemetry SDK for shipping local traces, SQL budgets, and structured spans to **Pulse** (or any OTLP collector) from Node.js, Bun, Deno, and Edge runtimes.

## Installation

```sh
bun add @pulse-kit/sdk
# or: npm install @pulse-kit/sdk
# or: pnpm add @pulse-kit/sdk
```

## 10-Second Hello World

```ts
import { createPulse } from "@pulse-kit/sdk";

const pulse = createPulse({
  service: "checkout-api",
  endpoint: "http://127.0.0.1:4318", // default local Pulse collector
  budgets: { sqlQueryMs: 25, httpP95Ms: 50 },
});

export async function createOrder(userId: string) {
  return pulse.span("orders.create", { userId }, async (ctx) => {
    const cart = await ctx.sql("SELECT * FROM carts WHERE user_id = $1", () =>
      db.carts.findUnique({ where: { userId } })
    );
    ctx.setAttribute("cart.items", cart.items.length);
    return chargeCustomer(cart);
  });
}
```

---

## Framework Adapters

<details open>
<summary><strong>Hono / Cloudflare Workers / Bun</strong></summary>

```ts
import { Hono } from "hono";
import { pulseHono } from "@pulse-kit/sdk/hono";

const app = new Hono();
app.use("*", pulseHono({ service: "edge-api" }));
```

</details>

<details>
<summary><strong>Express / Fastify</strong></summary>

```ts
import express from "express";
import { pulseExpress } from "@pulse-kit/sdk/express";

const app = express();
app.use(pulseExpress({ service: "core-api", ignoreRoutes: ["/health"] }));
```

</details>

<details>
<summary><strong>Next.js App Router (Server Actions &amp; Route Handlers)</strong></summary>

```ts
// instrumentation.ts
import { registerPulse } from "@pulse-kit/sdk/next";

export function register() {
  registerPulse({ service: "storefront-web" });
}
```

</details>

---

## API Reference

| Method | Signature | Description |
| :--- | :--- | :--- |
| **`createPulse(opts)`** | `(options: PulseOptions) => PulseClient` | Create an isolated telemetry client with OTLP batching |
| **`pulse.span(name, attrs, fn)`** | `<T>(name, attrs?, fn: (ctx) => Promise<T>) => Promise<T>` | Trace an async/sync block with automatic error & timing capture |
| **`ctx.sql(query, fn)`** | `<T>(statement: string, fn: () => Promise<T>) => Promise<T>` | Record a DB span and trigger N+1 / slow-query budget alerts |
| **`ctx.setAttribute(k, v)`** | `(key: string, value: string \| number \| boolean) => void` | Attach typed metadata to the active span |
| **`ctx.recordError(err)`** | `(error: unknown) => void` | Attach stack trace and mark span status as `ERROR` |
| **`pulse.flush()`** | `() => Promise<void>` | Drain buffered spans before serverless / CLI shutdown |

---

## Recipes

### Error Handling & Structured Context

Exceptions thrown inside `pulse.span()` are automatically recorded with stack traces and re-thrown untouched so your error handling stays identical:

```ts
try {
  await pulse.span("stripe.charge", { currency: "USD" }, async () => {
    throw new PaymentDeclinedError("insufficient_funds");
  });
} catch (err) {
  // Span is already marked ERROR with error.type = "PaymentDeclinedError"
  return Response.json({ error: "Payment failed" }, { status: 402 });
}
```

### Deterministic Unit Testing (No Network Calls)

Use the built-in in-memory transport to assert span emission and latency budgets directly inside your test suite:

```ts
import { createPulse, createMemoryTransport } from "@pulse-kit/sdk/testing";
import { expect, test } from "bun:test";

test("emits SQL span under 25ms budget", async () => {
  const transport = createMemoryTransport();
  const pulse = createPulse({ service: "test", transport });

  await pulse.span("checkout", () => Promise.resolve("ok"));
  await pulse.flush();

  expect(transport.spans).toHaveLength(1);
  expect(transport.spans[0].name).toBe("checkout");
  expect(transport.spans[0].status).toBe("OK");
});
```

### Environment Variables

| Variable | Default | Description |
| :--- | :--- | :--- |
| `PULSE_ENABLED` | `true` | Set to `false` to turn all calls into zero-cost no-ops |
| `OTEL_EXPORTER_OTLP_ENDPOINT` | `http://127.0.0.1:4318` | Target collector URL (local Pulse or production OTLP) |
| `PULSE_SAMPLE_RATE` | `1.0` | Head-based sampling ratio (`0.0` – `1.0`) |

---

## Versioning & Compatibility

Follows **Semantic Versioning**. Supports Node.js `>= 20`, Bun `>= 1.1`, Deno `>= 2.0`, and modern WinterCG edge runtimes.

## License

MIT
