import { Router } from "express";
import { createUser, findUser, getUserById } from "../controllers/taskController";

const router = Router();

router.post("/", createUser);
router.get("/", findUser);
router.get("/:id", getUserById);

export default router;
