import { Router } from "express";
import multer, { memoryStorage } from "multer";
import uploadCsvHandler from "../handlers/uploadCsv.ts";

const router = Router();

const fileMemoryStorage = memoryStorage();
const uploadMiddleware = multer({
  storage: fileMemoryStorage,
  limits: { fileSize: 1024 * 1024 * 5 },
});

router.post("/", uploadMiddleware.single("file"), uploadCsvHandler);

export default router;
