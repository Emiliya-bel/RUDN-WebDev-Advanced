import { Router } from "express";
import * as cardsController from "../controllers/cards.controller.ts";
import { validateHideDone } from "../middleware/validateHideDone.ts";
import { validateIsDone } from "../middleware/validateIsDone.ts";
import { requireAuth } from "../middleware/requireAuth.ts";

export const cardsRouter = Router();

cardsRouter.get("/", validateHideDone, cardsController.getAll);
cardsRouter.post("/", requireAuth, cardsController.create);
cardsRouter.patch("/:id", validateIsDone, cardsController.updateDone);
cardsRouter.delete("/:id", requireAuth, cardsController.remove);