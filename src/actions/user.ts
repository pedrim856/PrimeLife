"use server";

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function getDefaultUser() {
  let user = await prisma.user.findFirst();
  if (!user) {
    user = await prisma.user.create({
      data: {
        email: "test@primelife.com",
        name: "Prime User",
      }
    });
  }
  return user;
}

export async function getUserStats() {
  const user = await getDefaultUser();
  return {
    xp: user.xp,
    level: user.level,
    streak: user.streak,
    primeVersion: user.primeVersion
  };
}
