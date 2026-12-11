import { Router } from "express";

export const apiRouter = Router();

apiRouter.get("/", (_req, res) => {
  res.json({
    name: "finapp-service",
    version: "v1",
  });
});
