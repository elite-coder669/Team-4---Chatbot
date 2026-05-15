import prisma from "../app/lib/prisma"

export async function syncUserToDB(data: {
  id?: string
  name: string
  email: string
  password?: string
}) {
  const upsertWhere = data.id ? { id: data.id } : { email: data.email }

  return await prisma.user.upsert({
    where: upsertWhere,
    update: {
      name: data.name,
      email: data.email,
      ...(data.password ? { password: data.password } : {}),
    },
    create: {
      ...(data.id ? { id: data.id } : {}),
      name: data.name,
      email: data.email,
      password: data.password,
    },
  })
}