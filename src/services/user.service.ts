import { db } from "../lib/db";
import { ApiError } from "../utils/api-error";

export const getUsersService = async () => {
  const query = "select * from users";

  const result = await db.query(query);

  return result.rows;
};

export const getUserService = async (id: number) => {
  const query = `select * from users where id = ${id}`;

  const result = await db.query(query);

  if (result.rows.length === 0) {
    throw new ApiError("User not found", 400);
  }

  return result.rows[0];
};

export const createUserService = async (name: string) => {
  const query = `insert into users (name) values ('${name}');`;

  await db.query(query);

  return { message: "add new user success" };
};
