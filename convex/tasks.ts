import { v } from "convex/values";
import { query } from "./_generated/server";
import schema from "./schema";

export const get = query({
  args: {},
  returns: v.array(schema.doc("tasks")),
  handler: async (ctx) => {
    return ctx.db.query("tasks").withIndex("by_creation_time").take(20);
  },
});
