import { Router } from "express";
import multer, { memoryStorage } from "multer";
import uploadCsvHandler from "../handlers/uploadCsv.ts";
import path from "node:path";
import { AppError } from "../middlewares/errorHandler.ts";
import rateLimit from "express-rate-limit";

const router = Router();

const fileMemoryStorage = memoryStorage();
const uploadMiddleware = multer({
  storage: fileMemoryStorage,
  limits: { fileSize: 1024 * 1024 * 5 },
  fileFilter: (req, file, callback) => {
    if (
      file.mimetype !== "text/csv" ||
      path.extname(file.originalname).toLowerCase() !== ".csv"
    ) {
      return callback(
        new AppError({ message: "Only CSV files are allowed", status: 400 }),
      );
    }

    callback(null, true);
  },
});

const limiter = rateLimit({ windowMs: 60 * 1000, limit: 10 });

router.use(limiter);
router.post("/", uploadMiddleware.single("file"), uploadCsvHandler);

export default router;
