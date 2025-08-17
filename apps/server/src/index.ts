import { config } from "dotenv";
config();
import express, { Application, Request, Response } from "express";
import { toNodeHandler } from "better-auth/node";
import { auth } from "./utils/auth";

import cors from "cors";

const app: Application = express();

app.use(
  cors({
    origin: "http://localhost:3001", // il tuo frontend
    credentials: true, // necessario per cookie / Authorization headers
  })
);

app.all("/api/auth/*", toNodeHandler(auth.handler));
app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.send("hello world");
});

app.listen(3000, () => {
  console.log(`http://localhost:3000`);
});
