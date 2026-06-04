const quizStore = require('../store/quizStore');
const flashcardClient = require('../services/flashcardClient');

const generate = async (req, res) => {
  const deckId = parseInt(req.params.deckId);
  try {
    const deck = await flashcardClient.fetchDeck(deckId);
    const questions = deck.cards.map((card) => ({
      question: card.question,
      options: null,
    }));
    const quiz = quizStore.create(deck.id, deck.name, questions);
    res.status(201).json(quiz);
  } catch (error) {
    res.status(502).json({ error: `Failed to reach flashcard-service: ${error.message}` });
  }
};

const getAll = (req, res) => {
  res.json(quizStore.findAll());
};

const getById = (req, res) => {
  const quiz = quizStore.findById(parseInt(req.params.id));
  if (!quiz) return res.status(404).json({ error: 'Quiz not found' });
  res.json(quiz);
};

module.exports = { generate, getAll, getById };
