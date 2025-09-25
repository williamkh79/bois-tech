import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";

const applicationTables = {
  projects: defineTable({
    title: v.string(),
    description: v.string(),
    category: v.union(
      v.literal("cnc"), 
      v.literal("cnc_machine"),
      v.literal("assembly"), 
      v.literal("edging_machine"), 
      v.literal("cutting_automatic_machine"), 
      v.literal("cutting_manual_machine"), 
      v.literal("other")
    ),
    imageIds: v.optional(v.array(v.id("_storage"))), // Multiple images
    imageId: v.optional(v.id("_storage")), // Keep for backward compatibility
    videoId: v.optional(v.id("_storage")),
    featured: v.boolean(),
    createdBy: v.id("users"),
    likes: v.optional(v.number()), // Add likes counter
    views: v.optional(v.number()), // Add views counter
    // Add fields for comments and ratings
    comments: v.optional(v.array(v.object({
      id: v.string(),
      userId: v.id("users"),
      userName: v.string(),
      text: v.string(),
      timestamp: v.number(),
      rating: v.optional(v.number()), // 1-5 star rating
    }))),
    averageRating: v.optional(v.number()), // Average rating (1-5)
    totalRatings: v.optional(v.number()), // Number of ratings
  }).index("by_category", ["category"])
    .index("by_featured", ["featured"])
    .index("by_likes", ["likes"]) // Index for sorting by likes
    .index("by_views", ["views"]), // Index for sorting by views
  
  admins: defineTable({
    userId: v.id("users"),
    role: v.literal("admin"),
  }).index("by_user", ["userId"]),
  
  visitorCounters: defineTable({
    count: v.number(),
    lastUpdated: v.number(),
  }),
};

export default defineSchema({
  ...authTables,
  ...applicationTables,
});