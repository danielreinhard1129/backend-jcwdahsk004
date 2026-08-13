import express from "express";
import {
  createUserController,
  getUserController,
  getUsersController,
} from "../controllers/user.controller";

const userRoutes = express.Router();

userRoutes.get("/", getUsersController);
userRoutes.get("/:id", getUserController);
userRoutes.post("/", createUserController);

export { userRoutes };
