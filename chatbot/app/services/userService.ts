import prisma from "../lib/prisma";

export async function syncUserToDB(data: {
  id?: string
  email?: string
  name?: string
  password?: string
}) {
  const { id, email, name, password } = data

  if (!email || !name) {
    throw new Error("syncUserToDB requires non-empty email and name")
  }

  const where = id ? { id } : { email }

  const existing = await prisma.user.findUnique({ where })
  if (existing) {
    return existing
  }

  return await prisma.user.create({
    data: {
      ...(id ? { id } : {}),
      email,
      name,
      ...(password ? { password } : {}),
    },
  })
}
