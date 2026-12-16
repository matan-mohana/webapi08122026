const express = require('express');
const router = express.Router();
const ordersController = require('../Controllers/orders');


router.get('/', ordersController.getAll); // Endpoint Definition GET to All orders
router.get('/:oid',ordersController.getById); // GET orders by id 
router.post('/',ordersController.add); // POST new orders
router.delete('/:oid',ordersController.delete); // DELETE orders by id 
router.put('/:oid',ordersController.update); // PUT orders by id (update)


module.exports = router;