import type { FastifyInstance } from "fastify";
import { db } from "../db.js";
import { plans } from "../schema.js";
import { redis } from "../cache.js";

export async function plansRoutes(app: FastifyInstance) {
  app.get("/plans", async () => {
    const cached = await redis.get("plans:v1");
    if (cached) return cached;
    const rows = await db.select().from(plans);
    await redis.set("plans:v1", rows, { ex: 300 });
    return rows;
  });
}
