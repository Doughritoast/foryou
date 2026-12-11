import { int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export const confessionResponses = mysqlTable("confession_responses", {
  id: int("id").autoincrement().primaryKey(),
  choice: mysqlEnum("choice", ["yes", "maybe", "no"]).notNull(),
  senderName: varchar("senderName", { length: 120 }),
  message: text("message"),
  wantsReply: int("wantsReply").default(0).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;
export type ConfessionResponse = typeof confessionResponses.$inferSelect;
export type InsertConfessionResponse = typeof confessionResponses.$inferInsert;
