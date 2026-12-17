import { integer, pgTable, text, timestamp } from "drizzle-orm/pg-core";

export const plans = pgTable("plans", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  priceCents: integer("price_cents").notNull(),
  intervalWeeks: integer("interval_weeks").notNull(),
  stripePriceId: text("stripe_price_id").notNull(),
});

export const subscriptions = pgTable("subscriptions", {
  id: text("id").primaryKey(),
  customerId: text("customer_id").notNull(),
  planId: text("plan_id").notNull(),
  stripeSubscriptionId: text("stripe_subscription_id"),
  status: text("status").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const orders = pgTable("orders", {
  id: text("id").primaryKey(),
  subscriptionId: text("subscription_id").notNull(),
  customerId: text("customer_id").notNull(),
  status: text("status").notNull(),
  shippedAt: timestamp("shipped_at"),
});
