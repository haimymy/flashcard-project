module.exports = {
  PORT: process.env.PORT || 3000,
  APP_NAME: process.env.APP_NAME || 'flashcard-service',
  DB: {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT) || 5432,
    user: process.env.DB_USER || 'flashcard',
    password: process.env.DB_PASSWORD || 'flashcard123',
    database: process.env.DB_NAME || 'flashcarddb',
  },
};
