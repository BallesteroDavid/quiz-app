// Tableau des questions du quiz
const questions = [
  {
    question: "Qu'est-ce qu'une API REST ?",
    options: [
      "Une base de données spécifique",
      "Une interface qui permet au front et au back de communiquer via HTTP",
      "Un framework CSS"
    ],
    correct: 1
  },
  {
    question: "Quel est le rôle du CORS ?",
    options: [
      "Permettre au backend de styliser le front",
      "Autoriser le front à accéder aux ressources du backend sur un autre domaine",
      "Sécuriser la base de données"
    ],
    correct: 1
  },
  {
    question: "Que fait `useEffect` dans React ?",
    options: [
      "Déclare une variable globale",
      "Permet d’exécuter du code après un rendu ou au changement d’une dépendance",
      "Crée une route dans le backend"
    ],
    correct: 1
  },
  {
    question: "Pourquoi utilise-t-on `express.json()` dans le backend ?",
    options: [
      "Pour envoyer des fichiers HTML au front",
      "Pour que Express comprenne et parse le JSON envoyé par le front",
      "Pour gérer les CSS"
    ],
    correct: 1
  },
  {
    question: "Quelle méthode HTTP est utilisée pour récupérer des données ?",
    options: ["GET", "POST", "DELETE"],
    correct: 0
  },
  {
    question: "Pourquoi séparer frontend et backend ?",
    options: [
      "Pour mieux organiser le code et faciliter la maintenance",
      "Pour décorer l’interface",
      "Pour faire joli"
    ],
    correct: 0
  },
  {
    question: "Atif quoi ?",
    options: [
      "Atif tout court",
      "Atif mon chef",
      "Atif le maître kebabier"
    ],
    correct: 1
  },
  {
    question: "À quoi sert le state dans React ?",
    options: [
      "Stocker des données qui peuvent changer et faire re-render le composant",
      "Définir le style d’un composant",
      "Créer une route dans le backend"
    ],
    correct: 0
  },
  {
    question: "Que fait `props` dans React ?",
    options: [
      "Permet de passer des informations d’un composant parent à un composant enfant",
      "Crée une variable globale",
      "Gère les requêtes HTTP"
    ],
    correct: 0
  },
  {
    question: "Quel est le rôle d’Express dans Node.js ?",
    options: [
      "Gérer la logique front-end",
      "Créer facilement des routes et gérer les requêtes HTTP",
      "Stocker les données dans une base"
    ],
    correct: 1
  },
  {
    question: "Si la bonne réponse est la deuxième proposition quel est l'id de la proposition ?",
    options: [
      "0",
      "2",
      "1"
    ],
    correct: 1
  }
];

// Retourne la question demandée
export const getQuestion = (req, res) => {
  const index = parseInt(req.params.index);
  if (index < 0 || index >= questions.length) {
    return res.status(404).json({ message: "Question non trouvée" });
  }
  const { question, options } = questions[index];
  res.json({ question, options });
};

// Vérifie si la réponse est correcte
export const checkAnswer = (req, res) => {
  const index = parseInt(req.params.index);
  const answer = parseInt(req.query.answer);
  if (index < 0 || index >= questions.length) {
    return res.status(404).json({ message: "Question non trouvée" });
  }
  const isCorrect = questions[index].correct === answer;
  res.json({ correct: isCorrect });
};
