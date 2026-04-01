import { body } from "express-validator";

export const createRules = [
  body("department").trim().isLength({ min: 2 }),
  body("date").trim().isLength({ min: 4 }),
  body("slot").trim().isLength({ min: 2 }),
  body("symptoms").trim().isLength({ min: 3 }).withMessage("Symptoms required"),
];
