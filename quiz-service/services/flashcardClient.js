const config = require('../config');

const fetchDeck = async (deckId) => {
  const url = `${config.FLASHCARD_SERVICE_URL}/decks/${deckId}`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Flashcard service responded with ${response.status}`);
  }
  return response.json();
};

module.exports = { fetchDeck };
