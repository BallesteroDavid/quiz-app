// Import des modules
import express from "express";
// permet au frontend d'accéder au backend
import cors from "cors";
// pour charger les variables d'environnement
import dotenv from "dotenv";
// routes du quiz
import quizRoutes from "./routes/quizRoutes.js";

// lire les variables dans .env
dotenv.config();
const app = express();

// Middleware
// autorise le front à faire des requêtes
app.use(cors());
// permet de lire le JSON envoyé par le front
app.use(express.json());
// toutes les routes commencent par /api/quiz
app.use("/api/quiz", quizRoutes);

// Lancement du serveur
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Backend running on port ${PORT}`));
