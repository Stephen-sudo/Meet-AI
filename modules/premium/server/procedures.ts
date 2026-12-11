import { meetings, agents } from "@/db/schema";
import { polarClient } from "@/lib/polar";
import {
  createTRPCRouter,
  protectedProcedure,
} from "@/trpc/init";
import { count, eq } from "drizzle-orm";
import { db } from "@/db";

export const premiumRouter = createTRPCRouter({
  getCurrentSubscription: protectedProcedure.query(
    async ({ ctx }) => {
      const customer =
        await polarClient.customers.getStateExternal({
          externalId: ctx.session.user.id,
        });

      const subscription = customer.activeSubscriptions[0];
      if (!subscription) {
        return null;
      }

      const product = await polarClient.products.get({
        id: subscription.productId,
      });

      return product;
    },
  ),

  getProducts: protectedProcedure.query(async () => {
    const products = await polarClient.products.list({
      isArchived: false,
      isRecurring: true,
      sorting: ["price_amount"],
    });
    console.log(
      JSON.stringify(
        products.result.items.map((product) => ({
          name: product.name,
          prices: product.prices,
        })),
        null,
        2,
      ),
    );
    return products.result.items;
  }),

  getFreeUsage: protectedProcedure.query(
    async ({ ctx }) => {
      const customer =
        await polarClient.customers.getStateExternal({
          externalId: ctx.session.user.id,
        });

      const subscription = customer.activeSubscriptions[0];
      if (subscription) {
        return null;
      }

      const [userMeetings] = await db
        .select({
          count: count(meetings.id),
        })
        .from(meetings)
        .where(eq(meetings.userId, ctx.session.user.id));

      const [userAgents] = await db
        .select({
          count: count(agents.id),
        })
        .from(agents)
        .where(eq(agents.userId, ctx.session.user.id));

      return {
        meetingCount: userMeetings.count,
        agentCount: userAgents.count,
      };
    },
  ),
});
