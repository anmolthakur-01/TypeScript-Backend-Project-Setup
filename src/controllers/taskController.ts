import { Request, Response } from "express";
import { User } from "../models/taskModel";

export const createUser = async (req: Request, res: Response) => {
  try {
    const { name, email } = req.body;
    if (!name || !email) {
      return res.status(400).json({
        success: false,
        message: "Name and email is required",
      });
    }
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "User already exists",
      });
    }

    const user = await User.create({ name, email });

    res.status(201).json({
      success: true,
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

export const findUser = async (req: Request, res: Response) => {
  try {
    const users = await User.find();

    res.json({
      success: true,
      data: users,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

export const getUserById = async (req: Request, res: Response) =>{
 try {
   const user = await User.findById(req.params.id);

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
 } catch{
  return res.status(500).json({
    success: false,
    message: "Invalid user id",
  });
 }
}