// src/routes.ts
import { Router } from "express";
export const router = Router();

router.get("/emails", (req, res) => {
  res.json([
    {
      id: 1,
      subject: "Welcome to ReachInbox!",
      from: "team@reachinbox.com",
      body: "Your account is ready.",
    },
  ]);
});
