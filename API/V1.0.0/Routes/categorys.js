const express = require('express');
const router = express.Router();
const categorysController = require('../Controllers/categorys');


router.get('/', categorysController.getAll); // Endpoint Definition GET to All category
router.get('/:id',categorysController.getById); // GET category by id 
router.post('/',categorysController.add); // POST new category
router.delete('/:id',categorysController.delete); // DELETE category by id 
router.put('/:id',categorysController.update); // PUT category by id (update)


module.exports = router;