import express from "express";
import cookieParser from "cookie-parser";
import { cardsRouter } from "./routes/cards.routes.ts";
import { authRouter } from "./routes/auth.routes.ts";

export const app = express();

app.use(express.json());
app.use(cookieParser());

app.use("/cards", cardsRouter);
app.use("/auth", authRouter);

app.use((req, res) => {
  res.status(404).json({ error: `Такого пути нет: ${req.method} ${req.url}` });
});

app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(err);
  res.status(500).json({ error: "Что-то сломалось на сервере" });
});