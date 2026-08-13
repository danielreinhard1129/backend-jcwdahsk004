import { User } from "../generated/prisma/client.js";
import { prisma } from "../lib/prisma.js";
import { ApiError } from "../utils/api-error.js";

export const getUsersService = async () => {
  const users = await prisma.user.findMany({
    omit: { password: true },
    include: { addresses: true },
  });
  return users;
};

export const getUserService = async (id: number) => {
  const user = await prisma.user.findUnique({
    where: { id },
  });

  if (!user) {
    throw new ApiError("User not found", 400);
  }

  return user;
};

export const createUserService = async (
  name: string,
  email: string,
  password: string,
) => {
  await prisma.user.create({
    data: {
      name,
      email,
      password,
      role: "USER",
    },
  });

  return { message: "add new user success" };
};

export const updateUserService = async (id: number, body: Partial<User>) => {
  await getUserService(id);

  await prisma.user.update({
    where: { id: id },
    data: body,
  });

  return { message: "update user success" };
};

export const deleteUserService = async (id: number) => {
  await getUserService(id);

  await prisma.user.delete({
    where: { id },
  });

  return { message: "delete user success" };
};
