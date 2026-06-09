import { prisma } from "@/lib/prisma";

export async function getDemoUserId() {
  const email = process.env.DEMO_USER_EMAIL ?? "demo@animetracker.local";
  const user = await prisma.user.upsert({
    where: { email },
    update: {},
    create: {
      email,
      username: "demo",
      displayName: "Demo User"
    },
    select: { id: true }
  });

  return user.id;
}
