"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUserById = exports.findUser = exports.createUser = void 0;
const taskModel_1 = require("../models/taskModel");
const createUser = async (req, res) => {
    try {
        const { name, email } = req.body;
        if (!name || !email) {
            return res.status(400).json({
                success: false,
                message: "Name and email is required",
            });
        }
        const existingUser = await taskModel_1.User.findOne({ email });
        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "User already exists",
            });
        }
        const user = await taskModel_1.User.create({ name, email });
        res.status(201).json({
            success: true,
            data: user,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Server error",
        });
    }
};
exports.createUser = createUser;
const findUser = async (req, res) => {
    try {
        const users = await taskModel_1.User.find();
        res.json({
            success: true,
            data: users,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Server error",
        });
    }
};
exports.findUser = findUser;
const getUserById = async (req, res) => {
    try {
        const user = await taskModel_1.User.findById(req.params.id);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }
        res.json({
            success: true,
            data: user,
        });
    }
    catch {
        return res.status(500).json({
            success: false,
            message: "Invalid user id",
        });
    }
};
exports.getUserById = getUserById;
