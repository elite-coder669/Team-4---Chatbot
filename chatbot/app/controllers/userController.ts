import { syncUserToDB } from "../services/userService";

export const syncUserController = async (body: any) => {
  try {
    const user = await syncUserToDB(body);
    return { status: 200, data: user };
  } catch (error) {
    return { status: 500, data: { message: "Error syncing user" } };
  }
};