import type { FastifyInstance } from "fastify";
import { eq } from "drizzle-orm";
import { db } from "../db.js";
import { orders } from "../schema.js";

export async function orderRoutes(app: FastifyInstance) {
  app.get<{ Params: { customerId: string } }>("/customers/:customerId/orders", async (req) => {
    return db.select().from(orders).where(eq(orders.customerId, req.params.customerId));
  });
}
