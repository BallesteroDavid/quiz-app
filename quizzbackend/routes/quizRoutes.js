import express from "express";
import { getQuestion, checkAnswer } from "../controllers/quizController.js";

const router = express.Router();

// router.get("/", getMessage);

// Route pour récupérer une question par index
router.get("/question/:index", getQuestion);
// Route pour vérifier si la réponse choisie est correcte
router.get("/answer/:index", checkAnswer);

export default router;
