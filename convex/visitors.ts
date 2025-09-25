import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

// Define the visitor counter table structure
export const incrementVisitorCount = mutation({
  args: {},
  handler: async (ctx) => {
    // Get the visitor counter document (there should only be one)
    let counter = await ctx.db.query("visitorCounters").unique();
    
    // If no counter exists, create one
    if (!counter) {
      const id = await ctx.db.insert("visitorCounters", {
        count: 1,
        lastUpdated: Date.now(),
      });
      return 1;
    }
    
    // Increment the existing counter
    const newCount = (counter.count || 0) + 1;
    await ctx.db.patch(counter._id, {
      count: newCount,
      lastUpdated: Date.now(),
    });
    
    return newCount;
  },
});

export const getVisitorCount = query({
  args: {},
  handler: async (ctx) => {
    const counter = await ctx.db.query("visitorCounters").unique();
    return counter ? counter.count : 0;
  },
});

export const resetVisitorCount = mutation({
  args: {},
  handler: async (ctx) => {
    const counter = await ctx.db.query("visitorCounters").unique();
    
    if (counter) {
      await ctx.db.patch(counter._id, {
        count: 0,
        lastUpdated: Date.now(),
      });
      return 0;
    }
    
    return 0;
  },
});