import { useState } from "react";
import {
  Layers, ChevronLeft, ChevronRight, RotateCcw,
  Shuffle, CheckCircle2, XCircle, Sparkles
} from "lucide-react";

const flashcards = [
  {
    question: "What is Machine Learning?",
    answer: "Machine Learning is a branch of AI that allows systems to learn patterns from data and improve their performance without being explicitly programmed.",
    category: "Fundamentals",
  },
  {
    question: "What is supervised learning?",
    answer: "Supervised learning is a type of machine learning where a model is trained using labeled data containing input-output pairs.",
    category: "Learning Types",
  },
  {
    question: "What is unsupervised learning?",
    answer: "Unsupervised learning uses unlabeled data to identify hidden patterns, structures and relationships.",
    category: "Learning Types",
  },
  {
    question: "What is overfitting?",
    answer: "Overfitting occurs when a model learns the training data too closely, including noise, and performs poorly on unseen data.",
    category: "Model Evaluation",
  },
  {
    question: "What is a confusion matrix?",
    answer: "A confusion matrix is a table used to evaluate a classification model by comparing actual and predicted labels.",
    category: "Model Evaluation",
  },
];

export default function Flashcards() {
  const [cards, setCards] = useState(flashcards);
  const [current, setCurrent] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState([]);
  const [review, setReview] = useState([]);

  const card = cards[current];

  const nextCard = () => {
    setCurrent((value) => (value + 1) % cards.length);
    setFlipped(false);
  };

  const previousCard = () => {
    setCurrent((value) => (value - 1 + cards.length) % cards.length);
    setFlipped(false);
  };

  const markCard = (status) => {
    if (status === "known") {
      setKnown((prev) => prev.includes(card.question) ? prev : [...prev, card.question]);
      setReview((prev) => prev.filter((item) => item !== card.question));
    } else {
      setReview((prev) => prev.includes(card.question) ? prev : [...prev, card.question]);
      setKnown((prev) => prev.filter((item) => item !== card.question));
    }

    nextCard();
  };

  const shuffleCards = () => {
    setCards((currentCards) => [...currentCards].sort(() => Math.random() - 0.5));
    setCurrent(0);
    setFlipped(false);
  };

  const resetProgress = () => {
    setKnown([]);
    setReview([]);
    setCurrent(0);
    setFlipped(false);
  };

  return (
    <div className="flashcards-page">
      <div className="page-heading">
        <div>
          <h1>Flashcards</h1>
          <p>Practice important concepts with interactive flashcards.</p>
        </div>
        <button className="secondary-btn" onClick={shuffleCards}>
          <Shuffle size={17} />
          Shuffle
        </button>
      </div>

      <div className="flashcard-stats">
        <div className="flashcard-stat">
          <div className="flashcard-stat-icon purple"><Layers size={20} /></div>
          <div><strong>{cards.length}</strong><span>Total cards</span></div>
        </div>

        <div className="flashcard-stat">
          <div className="flashcard-stat-icon green"><CheckCircle2 size={20} /></div>
          <div><strong>{known.length}</strong><span>Mastered</span></div>
        </div>

        <div className="flashcard-stat">
          <div className="flashcard-stat-icon orange"><RotateCcw size={20} /></div>
          <div><strong>{review.length}</strong><span>Need review</span></div>
        </div>
      </div>

      <div className="flashcard-study-layout">
        <section className="flashcard-study-area">
          <div className="flashcard-progress-header">
            <span>Study session</span>
            <strong>Card {current + 1} of {cards.length}</strong>
          </div>

          <div className="flashcard-progress-track">
            <div style={{ width: `${((current + 1) / cards.length) * 100}%` }} />
          </div>

          <button
            className={`flashcard ${flipped ? "flipped" : ""}`}
            onClick={() => setFlipped((value) => !value)}
          >
            <span className="flashcard-category">{card.category}</span>

            <div className="flashcard-content">
              <div className="flashcard-sparkle"><Sparkles size={22} /></div>
              <h2>{flipped ? card.answer : card.question}</h2>
            </div>

            <span className="flashcard-flip-hint">
              {flipped ? "Click to see question" : "Click to reveal answer"}
            </span>
          </button>

          <div className="flashcard-navigation">
            <button className="secondary-btn" onClick={previousCard}>
              <ChevronLeft size={17} />
              Previous
            </button>

            <button
              className="secondary-btn"
              onClick={() => setFlipped((value) => !value)}
            >
              <RotateCcw size={16} />
              Flip card
            </button>

            <button className="secondary-btn" onClick={nextCard}>
              Next
              <ChevronRight size={17} />
            </button>
          </div>

          {flipped && (
            <div className="flashcard-rating">
              <p>How well did you know this?</p>
              <div>
                <button className="review-btn" onClick={() => markCard("review")}>
                  <XCircle size={17} />
                  Need review
                </button>
                <button className="mastered-btn" onClick={() => markCard("known")}>
                  <CheckCircle2 size={17} />
                  Got it!
                </button>
              </div>
            </div>
          )}
        </section>

        <aside className="flashcard-side-panel">
          <div className="flashcard-side-heading">
            <Layers size={18} />
            <strong>Your progress</strong>
          </div>

          <div className="progress-circle">
            <strong>{Math.round((known.length / cards.length) * 100)}%</strong>
            <span>Mastered</span>
          </div>

          <div className="flashcard-progress-details">
            <div><span>Mastered</span><strong>{known.length}</strong></div>
            <div><span>Need review</span><strong>{review.length}</strong></div>
            <div><span>Unreviewed</span><strong>{cards.length - known.length - review.length}</strong></div>
          </div>

          <button className="reset-progress-btn" onClick={resetProgress}>
            <RotateCcw size={15} />
            Reset progress
          </button>
        </aside>
      </div>
    </div>
  );
}