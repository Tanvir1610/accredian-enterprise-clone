import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// Mutation: insert a captured lead. Convex validates the argument types at the
// boundary using the validators below, in addition to the app-level checks in
// the Next.js route handler.
export const createLead = mutation({
  args: {
    name: v.string(),
    email: v.string(),
    company: v.string(),
    message: v.string(),
  },
  handler: async (ctx, args) => {
    const id = await ctx.db.insert("leads", args);
    return { id };
  },
});

// Query: most recent leads. Not exposed publicly by the app — intended for an
// authenticated admin view. Included to demonstrate the storage round-trip.
export const listLeads = query({
  args: { limit: v.optional(v.number()) },
  handler: async (ctx, { limit }) => {
    return await ctx.db.query("leads").order("desc").take(limit ?? 50);
  },
});
