const deckStore = require('../store/deckStore');

const getAll = async (req, res) => {
  try {
    const decks = await deckStore.findAll();
    res.json(decks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getById = async (req, res) => {
  try {
    const deck = await deckStore.findById(parseInt(req.params.id));
    if (!deck) return res.status(404).json({ error: 'Deck not found' });
    res.json(deck);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const create = async (req, res) => {
  try {
    const { name, cards } = req.body;
    if (!name) return res.status(400).json({ error: 'Name is required' });
    const deck = await deckStore.create(name, cards);
    res.status(201).json(deck);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const update = async (req, res) => {
  try {
    const { name, cards } = req.body;
    if (!name) return res.status(400).json({ error: 'Name is required' });
    const deck = await deckStore.update(parseInt(req.params.id), name, cards);
    if (!deck) return res.status(404).json({ error: 'Deck not found' });
    res.json(deck);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const remove = async (req, res) => {
  try {
    const deleted = await deckStore.remove(parseInt(req.params.id));
    if (!deleted) return res.status(404).json({ error: 'Deck not found' });
    res.json({ message: 'Deck deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { getAll, getById, create, update, remove };
