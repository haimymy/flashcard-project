const express = require('express');
const config = require('./config');
const quizRoutes = require('./routes/quiz');

const app = express();

app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: config.APP_NAME });
});

app.use('/quiz', quizRoutes);

app.listen(config.PORT, () => {
  console.log(`${config.APP_NAME} running on port ${config.PORT}`);
});
