import dotenv from "dotenv";

dotenv.config();

import app from "./app.ts";
import logger from "./src/utils/logger.ts";

const PORT = process.env.PORT;

app.listen(PORT, () => {
  logger.info(`Server started on port ${PORT}`);
});
