import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

// Database schema for the Convex deployment.
// Convex automatically adds `_id` and `_creationTime` to every document,
// so we only declare the fields we set ourselves.
export default defineSchema({
  leads: defineTable({
    name: v.string(),
    email: v.string(),
    company: v.string(),
    message: v.string(),
  })
    // Look leads up by email (e.g. to dedupe or find a contact later).
    .index("by_email", ["email"]),
});
