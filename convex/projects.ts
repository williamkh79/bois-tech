import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

export const list = query({
  args: {
    category: v.optional(v.union(
      v.literal("cnc"), 
      v.literal("cnc_machine"),
      v.literal("assembly"), 
      v.literal("edging_machine"), 
      v.literal("cutting_automatic_machine"), 
      v.literal("cutting_manual_machine"), 
      v.literal("other")
    )),
    featured: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    let projects;
    
    try {
      if (args.category) {
        projects = await ctx.db
          .query("projects")
          .withIndex("by_category", (q) => q.eq("category", args.category!))
          .order("desc")
          .collect();
      } else if (args.featured !== undefined) {
        projects = await ctx.db
          .query("projects")
          .withIndex("by_featured", (q) => q.eq("featured", args.featured!))
          .order("desc")
          .collect();
      } else {
        projects = await ctx.db.query("projects").order("desc").collect();
      }
    } catch (error) {
      // If there's a validation error due to invalid categories, fetch all projects
      // and filter them on the server side
      console.error("Database query error:", error);
      projects = await ctx.db.query("projects").order("desc").collect();
      
      // Filter out projects with invalid categories
      const validCategories = ["cnc", "cnc_machine", "assembly", "edging_machine", "cutting_automatic_machine", "cutting_manual_machine", "other"];
      projects = projects.filter(project => 
        !project.category || validCategories.includes(project.category)
      );
    }
    
    return Promise.all(
      projects.map(async (project) => {
        // Get multiple image URLs
        const imageUrls = project.imageIds
          ? await Promise.all(project.imageIds.map(id => ctx.storage.getUrl(id)))
          : project.imageId
            ? [await ctx.storage.getUrl(project.imageId)]
            : [];

        const videoUrl = project.videoId ? await ctx.storage.getUrl(project.videoId) : null;

        return {
          ...project,
          imageUrls,
          videoUrl,
          likes: project.likes || 0, // Default to 0 if not set
          views: project.views || 0, // Default to 0 if not set
          comments: project.comments || [], // Default to empty array if not set
          averageRating: project.averageRating || 0, // Default to 0 if not set
          totalRatings: project.totalRatings || 0, // Default to 0 if not set
        };
      })
    );
  },
});

export const create = mutation({
  args: {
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
    imageIds: v.optional(v.array(v.id("_storage"))),
    imageId: v.optional(v.id("_storage")), // Keep for backward compatibility
    videoId: v.optional(v.id("_storage")),
    featured: v.boolean(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    // Check if user is admin
    const adminRecord = await ctx.db
      .query("admins")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .unique();

    if (!adminRecord) {
      throw new Error("Not authorized - admin access required");
    }

    return await ctx.db.insert("projects", {
      ...args,
      createdBy: userId,
      // Initialize comment and rating fields
      comments: [],
      averageRating: 0,
      totalRatings: 0,
    });
  },
});

export const generateUploadUrl = mutation({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    // Check if user is admin
    const adminRecord = await ctx.db
      .query("admins")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .unique();
    
    if (!adminRecord) {
      throw new Error("Not authorized - admin access required");
    }

    return await ctx.storage.generateUploadUrl();
  },
});

export const deleteProject = mutation({
  args: { id: v.id("projects") },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    // Check if user is admin
    const adminRecord = await ctx.db
      .query("admins")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .unique();

    if (!adminRecord) {
      throw new Error("Not authorized - admin access required");
    }

    await ctx.db.delete(args.id);
  },
});

export const incrementLikes = mutation({
  args: { id: v.id("projects") },
  handler: async (ctx, args) => {
    const project = await ctx.db.get(args.id);
    if (!project) {
      throw new Error("Project not found");
    }
    
    const currentLikes = project.likes || 0;
    await ctx.db.patch(args.id, { likes: currentLikes + 1 });
    
    return currentLikes + 1;
  },
});

export const incrementViews = mutation({
  args: { id: v.id("projects") },
  handler: async (ctx, args) => {
    const project = await ctx.db.get(args.id);
    if (!project) {
      throw new Error("Project not found");
    }
    
    const currentViews = project.views || 0;
    await ctx.db.patch(args.id, { views: currentViews + 1 });
    
    return currentViews + 1;
  },
});

// New mutation to add a comment with optional rating
export const addComment = mutation({
  args: { 
    projectId: v.id("projects"),
    text: v.string(),
    rating: v.optional(v.number()), // 1-5 star rating
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    const project = await ctx.db.get(args.projectId);
    if (!project) {
      throw new Error("Project not found");
    }

    // Get user details for comment display
    const user = await ctx.db.get(userId);
    if (!user) {
      throw new Error("User not found");
    }

    // Validate rating if provided
    if (args.rating !== undefined && (args.rating < 1 || args.rating > 5)) {
      throw new Error("Rating must be between 1 and 5");
    }

    // Create new comment
    const newComment = {
      id: Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15),
      userId: userId,
      userName: user.name || user.email || "Anonymous",
      text: args.text,
      timestamp: Date.now(),
      rating: args.rating,
    };

    // Update project comments
    const updatedComments = [...(project.comments || []), newComment];
    
    // Update average rating if a rating was provided
    let averageRating = project.averageRating || 0;
    let totalRatings = project.totalRatings || 0;
    
    if (args.rating !== undefined) {
      // Calculate new average rating
      const currentTotalRating = averageRating * totalRatings;
      totalRatings += 1;
      averageRating = (currentTotalRating + args.rating) / totalRatings;
    }

    await ctx.db.patch(args.projectId, {
      comments: updatedComments,
      averageRating: averageRating,
      totalRatings: totalRatings,
    });

    return newComment;
  },
});

// New mutation to delete a comment
export const deleteComment = mutation({
  args: { 
    projectId: v.id("projects"),
    commentId: v.string(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    const project = await ctx.db.get(args.projectId);
    if (!project) {
      throw new Error("Project not found");
    }

    // Find the comment
    const commentIndex = (project.comments || []).findIndex(comment => comment.id === args.commentId);
    if (commentIndex === -1) {
      throw new Error("Comment not found");
    }

    // Check if user is admin or the comment author
    const comment = project.comments![commentIndex];
    const isAdmin = await ctx.db
      .query("admins")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .unique();

    if (userId !== comment.userId && !isAdmin) {
      throw new Error("Not authorized to delete this comment");
    }

    // Remove the comment
    const updatedComments = [...(project.comments || [])];
    const removedComment = updatedComments.splice(commentIndex, 1)[0];

    // Update average rating if the comment had a rating
    let averageRating = project.averageRating || 0;
    let totalRatings = project.totalRatings || 0;
    
    if (removedComment.rating !== undefined) {
      // Recalculate average rating
      if (totalRatings > 1) {
        const currentTotalRating = averageRating * totalRatings;
        totalRatings -= 1;
        averageRating = (currentTotalRating - removedComment.rating) / totalRatings;
      } else {
        averageRating = 0;
        totalRatings = 0;
      }
    }

    await ctx.db.patch(args.projectId, {
      comments: updatedComments,
      averageRating: averageRating,
      totalRatings: totalRatings,
    });

    return { success: true };
  },
});

export const updateProject = mutation({
  args: {
    id: v.id("projects"),
    title: v.optional(v.string()),
    description: v.optional(v.string()),
    category: v.optional(v.union(
      v.literal("cnc"), 
      v.literal("cnc_machine"),
      v.literal("assembly"), 
      v.literal("edging_machine"), 
      v.literal("cutting_automatic_machine"), 
      v.literal("cutting_manual_machine"), 
      v.literal("other")
    )),
    imageIds: v.optional(v.array(v.id("_storage"))),
    imageId: v.optional(v.id("_storage")), // Keep for backward compatibility
    videoId: v.optional(v.id("_storage")),
    featured: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    // Check if user is admin
    const adminRecord = await ctx.db
      .query("admins")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .unique();

    if (!adminRecord) {
      throw new Error("Not authorized - admin access required");
    }

    const { id, ...updateFields } = args;

    // Get existing project to preserve unchanged fields
    const existingProject = await ctx.db.get(id);
    if (!existingProject) {
      throw new Error("Project not found");
    }

    // Merge existing data with updates
    const updatedProject = {
      ...existingProject,
      ...updateFields,
    };

    await ctx.db.patch(id, updateFields);
    return updatedProject;
  },
});