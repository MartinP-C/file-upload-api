import app from "./app.ts";
import logger from "./src/utils/logger.ts";

// TODO: move port number to env
const PORT = 1234;

app.listen(PORT, () => {
  logger.info(`Server started on port ${PORT}`);
});
