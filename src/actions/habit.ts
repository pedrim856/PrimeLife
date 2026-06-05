"use server";

import { PrismaClient } from "@prisma/client";
import { getDefaultUser } from "./user";
import { revalidatePath } from "next/cache";

const prisma = new PrismaClient();

export async function getHabits() {
  const user = await getDefaultUser();
  return prisma.habit.findMany({
    where: { userId: user.id },
    include: { logs: true }
  });
}

export async function createHabit(formData: FormData) {
  const user = await getDefaultUser();
  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const xpReward = parseInt(formData.get("xpReward") as string) || 10;
  
  if (!title) return;
  
  await prisma.habit.create({
    data: {
      title,
      description,
      xpReward,
      frequency: "daily",
      userId: user.id
    }
  });
  
  revalidatePath("/dashboard/habits");
  revalidatePath("/dashboard");
}

export async function completeHabit(habitId: string) {
  const user = await getDefaultUser();
  
  const habit = await prisma.habit.findUnique({ where: { id: habitId } });
  if (!habit) return;
  
  // Check if already completed today
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const existingLog = await prisma.habitLog.findFirst({
    where: {
      habitId,
      completedAt: { gte: today }
    }
  });
  
  if (existingLog) return; // Already completed today

  await prisma.$transaction([
    prisma.habitLog.create({
      data: { habitId }
    }),
    prisma.user.update({
      where: { id: user.id },
      data: { 
        xp: { increment: habit.xpReward },
        primeVersion: { increment: 0.1 } // Small increment for gamification
      }
    })
  ]);
  
  revalidatePath("/dashboard/habits");
  revalidatePath("/dashboard");
}

export async function deleteHabit(habitId: string) {
  await prisma.habit.delete({
    where: { id: habitId }
  });
  revalidatePath("/dashboard/habits");
  revalidatePath("/dashboard");
}
