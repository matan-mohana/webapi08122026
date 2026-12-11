const express = require('express'); // Import\Conect express lib
const router = express.Router(); // Create router Object
const productController = require('../Controllers/products');


router.get('/', productController.getAll); // Endpoint Definition GET to All Products
router.get('/:id',productController.getById); // GET product by id 
router.post('/',productController.add); // POST new product
router.delete('/:id',productController.delete); // DELETE product by id 
router.put('/:id',productController.update); // PUT product by id (update)


module.exports = router;

