const express = require('express');
const config = require('./config');
const deckRoutes = require('./routes/decks');
const deckStore = require('./store/deckStore');

const app = express();

app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: config.APP_NAME });
});

app.use('/decks', deckRoutes);

deckStore.init()
  .then(() => {
    app.listen(config.PORT, () => {
      console.log(`${config.APP_NAME} running on port ${config.PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to initialize database:', err.message);
    process.exit(1);
  });
