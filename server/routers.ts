import { z } from "zod";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import * as db from "./db";
import { notifyOwner } from "./_core/notification";

/**
 * Define all tRPC procedures here.
 * Procedures are your API endpoints—call them from the client with trpc.*.useQuery/useMutation.
 */
export const appRouter = router({
  // ============================================================
  // Auth procedures
  // ============================================================
  auth: router({
    me: publicProcedure.query(({ ctx }) => {
      return ctx.user ?? null;
    }),
    logout: protectedProcedure.mutation(async ({ ctx }) => {
      // Clear the session cookie
      ctx.res.clearCookie("manus_session");
      return { success: true };
    }),
  }),

  // ============================================================
  // Inquiry procedures
  // ============================================================
  inquiries: router({
    /**
     * Submit a new inquiry (public endpoint)
     */
    submit: publicProcedure
      .input(
        z.object({
          companyName: z.string().min(1, "Company name is required"),
          contactName: z.string().min(1, "Contact name is required"),
          email: z.string().email("Valid email is required"),
          phone: z.string().optional(),
          country: z.string().optional(),
          productCategory: z.string().optional(),
          message: z.string().min(10, "Message must be at least 10 characters"),
        })
      )
      .mutation(async ({ input }) => {
        // Create inquiry in database
        const result = await db.createInquiry({
          ...input,
          source: "website",
          status: "new",
          isRead: false,
        });

        // Notify owner about new inquiry
        await notifyOwner({
          title: `New Inquiry from ${input.companyName}`,
          content: `**Contact:** ${input.contactName} (${input.email})\n**Company:** ${input.companyName}\n**Country:** ${input.country || "Not specified"}\n**Product Category:** ${input.productCategory || "Not specified"}\n\n**Message:**\n${input.message}`,
        });

        return { success: true, inquiryId: result.insertId };
      }),

    /**
     * Get all inquiries (admin only)
     */
    getAll: protectedProcedure.query(async ({ ctx }) => {
      // Only allow admin users to view inquiries
      if (ctx.user.role !== "admin") {
        throw new Error("Unauthorized");
      }
      return db.getAllInquiries();
    }),

    /**
     * Update inquiry status (admin only)
     */
    updateStatus: protectedProcedure
      .input(
        z.object({
          id: z.number(),
          status: z.enum(["new", "contacted", "quoted", "closed"]),
        })
      )
      .mutation(async ({ input, ctx }) => {
        if (ctx.user.role !== "admin") {
          throw new Error("Unauthorized");
        }
        await db.updateInquiryStatus(input.id, input.status);
        return { success: true };
      }),

    /**
     * Mark inquiry as read (admin only)
     */
    markAsRead: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input, ctx }) => {
        if (ctx.user.role !== "admin") {
          throw new Error("Unauthorized");
        }
        await db.markInquiryAsRead(input.id);
        return { success: true };
      }),

    /**
     * Get unread inquiries count (admin only)
     */
    getUnreadCount: protectedProcedure.query(async ({ ctx }) => {
      if (ctx.user.role !== "admin") {
        throw new Error("Unauthorized");
      }
      return db.getUnreadInquiriesCount();
    }),
  }),

  // ============================================================
  // System procedures
  // ============================================================
  system: router({
    notifyOwner: protectedProcedure
      .input(
        z.object({
          title: z.string(),
          content: z.string(),
        })
      )
      .mutation(async ({ input }) => {
        const success = await notifyOwner(input);
        return { success };
      }),
  }),
});

export type AppRouter = typeof appRouter;
