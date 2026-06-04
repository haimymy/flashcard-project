const express = require('express');
const router = express.Router();
const quizController = require('../controllers/quizController');

router.post('/generate/:deckId', quizController.generate);
router.get('/', quizController.getAll);
router.get('/:id', quizController.getById);

module.exports = router;
