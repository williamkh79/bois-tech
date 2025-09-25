import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

export const isAdmin = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      return false;
    }

    const adminRecord = await ctx.db
      .query("admins")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .unique();
    
    return !!adminRecord;
  },
});

export const makeAdmin = mutation({
  args: { userId: v.id("users") },
  handler: async (ctx, args) => {
    // This is a one-time setup function - in production you'd want better security
    const existingAdmin = await ctx.db
      .query("admins")
      .withIndex("by_user", (q) => q.eq("userId", args.userId))
      .unique();
    
    if (existingAdmin) {
      return existingAdmin._id;
    }

    return await ctx.db.insert("admins", {
      userId: args.userId,
      role: "admin",
    });
  },
});

export const ensureAdminAccess = mutation({
  args: {},
  handler: async (ctx) => {
    try {
      const userId = await getAuthUserId(ctx);
      if (!userId) {
        console.log("ensureAdminAccess: No user ID found - user not authenticated");
        throw new Error("Not authenticated");
      }

      // Get user details
      const user = await ctx.db.get(userId);
      if (!user || !user.email) {
        console.log("ensureAdminAccess: User not found or no email");
        throw new Error("User not found or no email");
      }

      console.log(`ensureAdminAccess: Checking access for user: ${user.email}`);

      // Check if this is the admin email
      if (user.email === "admin@boistech.com") {
        // Check if user is already admin
        const existingAdmin = await ctx.db
          .query("admins")
          .withIndex("by_user", (q) => q.eq("userId", userId))
          .unique();

        if (!existingAdmin) {
          // Make this user an admin
          await ctx.db.insert("admins", {
            userId: userId,
            role: "admin",
          });
          console.log(`Admin record created for user: ${user.email}`);
        } else {
          console.log(`User ${user.email} is already an admin`);
        }
        return true;
      }

      console.log(`Access denied for user: ${user.email}`);
      return false;
    } catch (error) {
      console.error("ensureAdminAccess error:", error);
      throw error; // Re-throw to maintain error handling
    }
  },
});
