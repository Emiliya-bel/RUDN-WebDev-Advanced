import { Router } from "express";
import * as cardsController from "../controllers/cards.controller.ts";
import { validateHideDone } from "../middleware/validateHideDone.ts";
import { validateIsDone } from "../middleware/validateIsDone.ts";

export const cardsRouter = Router();

cardsRouter.get("/", validateHideDone, cardsController.getAll);
cardsRouter.patch("/:id", validateIsDone, cardsController.updateDone);