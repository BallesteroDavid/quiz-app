import { useEffect, useState } from "react";

export default function Quiz() {
  // numero de la question actuelle
  const [index, setIndex] = useState(0);
  // contenu de la question actuelle
  const [question, setQuestion] = useState(null);
  // msg feedback (bonne ou mauvaise reponse)
  const [message, setMessage] = useState("");
  // pour savoir si le quiz est termine
  const [quizFinished, setQuizFinished] = useState(false); // nouveau flag

  // nbr total de question 
  const totalQuestions = 11;

  // Chargez la question actuelle depuis le backend
  useEffect(() => {
    if (!quizFinished) {
      fetch(`/api/quiz/question/${index}`)
        .then(res => res.json())
        .then(data => setQuestion(data))
        .catch(err => console.log(err));
        // Réinitialiser le message à chaque nouvelle question
      setMessage("");
    }
  }, [index, quizFinished]);

  //// Vérifie la réponse choisie par l'utilisateur
  const handleAnswer = (i) => {
    fetch(`/api/quiz/answer/${index}?answer=${i}`)
      .then(res => res.json())
      .then(data => {
        if (data.correct) {
          setMessage("✅ Bonne réponse !");
          if (index + 1 < totalQuestions) {
            // Passer à la question suivante après 1s (1000ms = 1sec)
            setTimeout(() => setIndex(index + 1), 1000);
          } else {
            // Dernière question validée, le quiz est terminé
            setMessage("🎉 Félicitations, vous avez réussi le quizz !");
            setQuizFinished(true); // le quiz est terminé
          }
        } else {
          setMessage("❌ Mauvaise réponse, essayez encore !");
        }
      });
  };

  // Réinitialise le quiz pour rejouer
  const resetQuiz = () => {
    // Revenir à la première question
    setIndex(0);
    // Réinitialiser le message
    setMessage("");
    // Forcer le rechargement de la question
    setQuestion(null);
    // Remettre quizFinished à false
    setQuizFinished(false);
  };

    // Affichage d'un message de chargement si la question n'est pas encore disponible
  if (!question && !quizFinished) return <div>Chargement...</div>;

  return (
    <div className="quiz-container">
      <h1>Quiz Front/Back</h1>
      {/* Affichage des questions si le quiz n'est pas terminé */}
      {!quizFinished && question && (
        <>
          <p>{question.question}</p>
          <ul>
            {question.options.map((opt, i) => (
              <li key={i}>
                <button onClick={() => handleAnswer(i)}>{opt}</button>
              </li>
            ))}
          </ul>
        </>
      )}
      {/* Message de feedback (bonne ou mauvaise réponse) */}
      {message && (
        <p
          className={`message ${
            message.includes("Bonne") || message.includes("Félicitations")
              ? "correct"
              : "incorrect"
          }`}
        >
          {message}
        </p>
      )}
      {/* Bouton pour recommencer le quiz une fois terminé */}
      {quizFinished && (
        <button className="reset" onClick={resetQuiz}>
          🔄 Rejouer le quiz
        </button>
      )}
    </div>
  );
}
