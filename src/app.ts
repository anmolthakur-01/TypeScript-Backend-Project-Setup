import express, { Request, Response } from "express";
import dotenv from "dotenv";
import userRoutes from "./routes/taskRoutes";
import connectDB from "./utils/db";
dotenv.config();

const app = express();
const port = process.env.PORT;

app.use(express.json());

connectDB();

app.get("/", (req: Request, res: Response) => {
  res.send("Hello World!");
});

app.use("/api/users", userRoutes);

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});

export default app;
