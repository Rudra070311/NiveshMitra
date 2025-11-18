import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  stocks: defineTable({
    symbol: v.string(),
    name: v.string(),
    exchange: v.string(),
    current_price: v.number(),
    change_amount: v.number(),
    change_percent: v.number(),
    volume: v.number(),
    market_cap: v.number(),
    pe_ratio: v.number(),
    updated_at: v.string(),
  }),

  predictions: defineTable({
    symbol: v.string(),
    predicted_price: v.number(),
    confidence: v.number(),
    direction: v.string(),
    factors: v.array(v.string()),
    timeframe: v.string(),
    timestamp: v.string(),
  }),

  users: defineTable({
    email: v.string(),
    name: v.string(),
    role: v.string(),      // free, paid1, paid2
    provider: v.string(),
    created_at: v.string(),
  }),
});
