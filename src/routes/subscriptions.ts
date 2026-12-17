import type { FastifyInstance } from "fastify";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "../db.js";
import { plans } from "../schema.js";
import { stripe } from "../stripe.js";
import { checkoutLimit } from "../cache.js";

const Body = z.object({ planId: z.string() });

export async function subscriptionRoutes(app: FastifyInstance) {
  app.post("/subscriptions/checkout", async (req, reply) => {
    const { success } = await checkoutLimit.limit(req.ip);
    if (!success) return reply.code(429).send({ error: "slow down" });

    const { planId } = Body.parse(req.body);
    const [plan] = await db.select().from(plans).where(eq(plans.id, planId));
    if (!plan) return reply.code(404).send({ error: "unknown plan" });

    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      line_items: [{ price: plan.stripePriceId, quantity: 1 }],
      success_url: `${process.env.STOREFRONT_ORIGIN}/welcome`,
      cancel_url: `${process.env.STOREFRONT_ORIGIN}/`,
    });
    return { sessionId: session.id };
  });
}
