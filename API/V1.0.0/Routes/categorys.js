const express = require('express'); // Import\Conect express lib
const router = express.Router(); // Create router Object
const categorysController = require('../Controllers/categorys');


router.get('/', categorysController.getAll); // Endpoint Definition GET to All Products
router.get('/:id',categorysController.getById); // GET product by id 
router.post('/',categorysController.add); // POST new product
router.delete('/:id',categorysController.delete); // DELETE product by id 
router.put('/:id',categorysController.update); // PUT product by id (update)


module.exports = router;