const express = require('express');
const router = express.Router();
const ordersController = require('../Controllers/orders');


router.get('/', ordersController.getAll); // Endpoint Definition GET to All Products
router.get('/:id',ordersController.getById); // GET product by id 
router.post('/',ordersController.add); // POST new product
router.delete('/:id',ordersController.delete); // DELETE product by id 
router.put('/:id',ordersController.update); // PUT product by id (update)


module.exports = router;