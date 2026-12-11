import { z } from "zod";
import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { adminProcedure, publicProcedure, router } from "./_core/trpc";
import { createConfessionResponse, listConfessionResponses } from "./db";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),
  confession: router({
    submit: publicProcedure
      .input(z.object({
        choice: z.enum(["yes", "maybe", "no"]),
        senderName: z.string().trim().max(120).optional(),
        message: z.string().trim().max(2000).optional(),
        wantsReply: z.boolean().default(false),
      }))
      .mutation(async ({ input }) => {
        await createConfessionResponse({
          choice: input.choice,
          senderName: input.senderName || null,
          message: input.message || null,
          wantsReply: input.wantsReply ? 1 : 0,
        });
        return { success: true } as const;
      }),
    inbox: adminProcedure.query(async () => listConfessionResponses()),
  }),
});

export type AppRouter = typeof appRouter;
