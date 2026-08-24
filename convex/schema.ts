import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  posts: defineTable({
    slug: v.string(),
    title: v.string(),
    excerpt: v.string(),
    content: v.array(v.string()),
    category: v.string(),
    publishedAt: v.string(),
    publishedAtTs: v.number(),
    readTimeMinutes: v.number(),
    coverGradient: v.string(),
    coverImageUrl: v.optional(v.string()),
    status: v.union(v.literal("published"), v.literal("draft")),
    featured: v.boolean(),
    seoDescription: v.string(),
    views: v.optional(v.number()),
    likes: v.optional(v.number()),
    createdAt: v.string(),
    updatedAt: v.string(),
  })
    .index("by_slug", ["slug"])
    .index("by_status_publishedAtTs", ["status", "publishedAtTs"])
    .index("by_featured_publishedAtTs", ["featured", "publishedAtTs"]),

  comments: defineTable({
    postId: v.id("posts"),
    author: v.string(),
    message: v.string(),
    createdAt: v.string(),
    createdAtTs: v.number(),
    adminReply: v.optional(v.string()),
    adminReplyAuthor: v.optional(v.string()),
    adminReplyAt: v.optional(v.string()),
    status: v.optional(
      v.union(
        v.literal("approved"),
        v.literal("pending"),
        v.literal("hidden"),
        v.literal("spam"),
      ),
    ),
    parentId: v.optional(v.id("comments")),
    authorType: v.optional(v.union(v.literal("user"), v.literal("admin"))),
    likes: v.optional(v.number()),
    pinned: v.optional(v.boolean()),
    highlighted: v.optional(v.boolean()),
  }).index("by_postId_createdAtTs", ["postId", "createdAtTs"]),

  podcastEpisodes: defineTable({
    slug: v.string(),
    title: v.string(),
    excerpt: v.string(),
    description: v.string(),
    showTitle: v.string(),
    publishedAt: v.string(),
    publishedAtTs: v.number(),
    durationMinutes: v.number(),
    audioUrl: v.string(),
    coverImageUrl: v.optional(v.string()),
    status: v.union(v.literal("published"), v.literal("draft")),
    featured: v.boolean(),
    seoDescription: v.string(),
    listens: v.optional(v.number()),
    tags: v.optional(v.array(v.string())),
    createdAt: v.string(),
    updatedAt: v.string(),
  })
    .index("by_slug", ["slug"])
    .index("by_status_publishedAtTs", ["status", "publishedAtTs"])
    .index("by_featured_publishedAtTs", ["featured", "publishedAtTs"]),

  podcastLikes: defineTable({
    episodeId: v.id("podcastEpisodes"),
    fingerprint: v.string(),
    createdAt: v.string(),
  })
    .index("by_episode", ["episodeId"])
    .index("by_episode_fingerprint", ["episodeId", "fingerprint"]),

  adminDeviceTokens: defineTable({
    token: v.string(),
    platform: v.string(),
    createdAt: v.string(),
    updatedAt: v.string(),
  }).index("by_token", ["token"]),

  newsletterSubscribers: defineTable({
    email: v.string(),
    createdAt: v.string(),
  }).index("by_email", ["email"]),

  dailyDose: defineTable({
    singletonKey: v.string(),
    text: v.string(),
    author: v.optional(v.string()),
    active: v.boolean(),
    style: v.union(v.literal("scroll"), v.literal("flash")),
    updatedAt: v.string(),
    updatedAtTs: v.number(),
  }).index("by_singletonKey", ["singletonKey"]),

  scheduledDoses: defineTable({
    date: v.string(),           // YYYY-MM-DD
    text: v.string(),
    author: v.optional(v.string()),
    style: v.union(v.literal("scroll"), v.literal("flash")),
    createdAt: v.string(),
    updatedAt: v.string(),
  }).index("by_date", ["date"]),

  changeMakers: defineTable({
    name: v.string(),
    tagline: v.string(),
    story: v.string(),
    imageUrl: v.optional(v.string()),
    link: v.optional(v.string()),
    weekOf: v.string(),
    weekOfTs: v.number(),
    published: v.boolean(),
    createdAt: v.string(),
    updatedAt: v.string(),
  })
    .index("by_weekOfTs", ["weekOfTs"])
    .index("by_published_weekOfTs", ["published", "weekOfTs"]),

  mediaAppearances: defineTable({
    title: v.string(),
    outlet: v.string(),         // e.g. "Deccan Chronicle", "Radio Mirchi"
    category: v.union(
      v.literal("tv"),
      v.literal("radio"),
      v.literal("print"),
      v.literal("online"),
      v.literal("podcast"),
      v.literal("event"),
    ),
    date: v.string(),           // YYYY-MM-DD
    dateTs: v.number(),
    description: v.optional(v.string()),
    link: v.optional(v.string()),
    imageUrl: v.optional(v.string()),
    featured: v.boolean(),
    createdAt: v.string(),
    updatedAt: v.string(),
  })
    .index("by_dateTs", ["dateTs"])
    .index("by_featured_dateTs", ["featured", "dateTs"]),

  // Host-led discussions — Sudha posts a prompt, readers reply
  discussionTopics: defineTable({
    title: v.string(),
    body: v.string(),              // the "line to discuss"
    guidelines: v.optional(v.string()),
    imageUrl: v.optional(v.string()),
    author: v.string(),
    category: v.string(),          // e.g. "Cricket", "Culture", "Women", "General"
    createdAt: v.string(),
    createdAtTs: v.number(),
    lastActivityTs: v.number(),
    replyCount: v.number(),
    status: v.union(
      v.literal("approved"),
      v.literal("hidden"),
      v.literal("spam"),
    ),
    pinned: v.optional(v.boolean()),
  })
    .index("by_lastActivityTs", ["lastActivityTs"])
    .index("by_status_lastActivityTs", ["status", "lastActivityTs"]),

  discussionReplies: defineTable({
    topicId: v.id("discussionTopics"),
    author: v.string(),
    message: v.string(),
    createdAt: v.string(),
    createdAtTs: v.number(),
    authorType: v.optional(v.union(v.literal("user"), v.literal("admin"))),
    status: v.union(
      v.literal("approved"),
      v.literal("hidden"),
      v.literal("spam"),
    ),
  }).index("by_topicId_createdAtTs", ["topicId", "createdAtTs"]),
  // Comic-strip series — vertical scrolling panels, one row per episode
  comicEpisodes: defineTable({
    title: v.string(),
    episodeNumber: v.number(),
    summary: v.optional(v.string()),
    coverImageUrl: v.optional(v.string()),
    panels: v.array(
      v.object({
        imageUrl: v.string(),
        caption: v.optional(v.string()),
      }),
    ),
    published: v.boolean(),
    publishedAt: v.string(),
    publishedAtTs: v.number(),
    createdAt: v.string(),
    updatedAt: v.string(),
  })
    .index("by_episodeNumber", ["episodeNumber"])
    .index("by_published_publishedAtTs", ["published", "publishedAtTs"]),
});
