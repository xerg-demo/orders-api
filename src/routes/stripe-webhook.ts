import type { FastifyInstance } from "fastify";
import { randomUUID } from "node:crypto";
import { db } from "../db.js";
import { orders } from "../schema.js";
import { stripe } from "../stripe.js";
import { enqueueFulfillment } from "../queue.js";

export async function stripeWebhook(app: FastifyInstance) {
  app.post("/stripe", { config: { rawBody: true } }, async (req, reply) => {
    const event = stripe.webhooks.constructEvent(
      (req as any).rawBody,
      req.headers["stripe-signature"] as string,
      process.env.STRIPE_WEBHOOK_SECRET!,
    );

    if (event.type === "invoice.paid") {
      const invoice = event.data.object;
      const orderId = randomUUID();
      await db.insert(orders).values({
        id: orderId,
        subscriptionId: String(invoice.subscription),
        customerId: String(invoice.customer),
        status: "paid",
      });
      await enqueueFulfillment(orderId, String(invoice.customer));
    }

    return reply.send({ received: true });
  });
}
