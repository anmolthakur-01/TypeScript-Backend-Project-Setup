"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const taskController_1 = require("../controllers/taskController");
const router = (0, express_1.Router)();
router.post("/", taskController_1.createUser);
router.get("/", taskController_1.findUser);
router.get("/:id", taskController_1.getUserById);
exports.default = router;
