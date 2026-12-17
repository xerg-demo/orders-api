import Fastify from "fastify";
import * as Sentry from "@sentry/node";
import { plansRoutes } from "./routes/plans.js";
import { subscriptionRoutes } from "./routes/subscriptions.js";
import { orderRoutes } from "./routes/orders.js";
import { stripeWebhook } from "./routes/stripe-webhook.js";

Sentry.init({ dsn: process.env.SENTRY_DSN, tracesSampleRate: 0.1 });

const app = Fastify({ logger: true });

app.register(plansRoutes, { prefix: "/v1" });
app.register(subscriptionRoutes, { prefix: "/v1" });
app.register(orderRoutes, { prefix: "/v1" });
app.register(stripeWebhook, { prefix: "/webhooks" });

app.get("/healthz", async () => ({ ok: true }));

Sentry.setupFastifyErrorHandler(app);

app.listen({ port: Number(process.env.PORT ?? 8080), host: "0.0.0.0" });
