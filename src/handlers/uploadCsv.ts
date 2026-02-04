import type { RequestHandler } from "express";

const uploadCsvHandler: RequestHandler = (req, res) => {
  if (!req.headers["content-type"]?.startsWith("multipart/form")) {
    return res
      .status(400)
      .json({ error: 'Content-Type must be "multipart/form"' });
  }

  console.log("file", req.file);
  console.log(req.body);

  if (req.body === undefined) {
    return res.status(400).json({ error: "Must include a file" });
  }

  res.status(200).json();
};

export default uploadCsvHandler;
