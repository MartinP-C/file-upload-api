import app from "./app.ts";

// TODO: move port number to env
const PORT = 1234;

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
