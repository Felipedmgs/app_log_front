import { Router } from "express";
import { getRegistros } from "../controllers/minhaTabelaController.js";

const router = Router();

router.get("/registros", getRegistros);

export default router;
