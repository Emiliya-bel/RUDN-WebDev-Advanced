import express from "express";
import { cardsRouter } from "./routes/cards.routes.ts";

const app = express();

app.use(express.json());

app.use("/cards", cardsRouter);

app.listen(3001, () => {
  console.log("Server started on port 3001");
});