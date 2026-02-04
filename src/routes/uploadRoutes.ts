import { Router } from "express";
import uploadCsvHandler from "../handlers/uploadCsv.ts";

const router = Router();

router.post("/", uploadCsvHandler);

export default router;
