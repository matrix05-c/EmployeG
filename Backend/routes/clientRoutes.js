const express = require('express');
const router = express.Router();

const clientController = require('../controllers/clientController');

router.get('/stats', clientController.getStats);
router.get('/', clientController.getClients);
router.post('/', clientController.addClient);
router.put('/:id',clientController.updateClient);
router.delete('/:id', clientController.deleteClient);
router.get('/:id', clientController.getOneClient);

module.exports = router;