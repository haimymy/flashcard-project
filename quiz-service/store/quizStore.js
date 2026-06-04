let quizzes = [];
let nextId = 1;

const create = (deckId, deckName, questions) => {
  const quiz = {
    id: nextId++,
    deckId,
    deckName,
    questions,
    createdAt: new Date().toISOString(),
  };
  quizzes.push(quiz);
  return quiz;
};

const findAll = () => quizzes;

const findById = (id) => quizzes.find((q) => q.id === id);

module.exports = { create, findAll, findById };
