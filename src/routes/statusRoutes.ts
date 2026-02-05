import { Router } from "express";
import getUploadStatus from "../handlers/getUploadStatus.ts";

const router = Router();

router.get("/:uploadId", getUploadStatus);

export default router;
