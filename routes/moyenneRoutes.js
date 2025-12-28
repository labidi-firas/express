const express = require('express');
const router = express.Router();
const moyenneController = require('../controllers/MoyenneController');

// CRUD routes for moyenne
router.post('/', moyenneController.create);
router.get('/', moyenneController.getAllMoyenne);
router.get('/:id', moyenneController.getMoyenneById);
router.put('/:id', moyenneController.updateMoyenne);
router.delete('/:id', moyenneController.deleteMoyenne);

module.exports = router;
