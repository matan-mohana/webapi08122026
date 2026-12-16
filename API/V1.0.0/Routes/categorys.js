const express = require('express');
const router = express.Router();
const categorysController = require('../Controllers/categorys');


router.get('/', categorysController.getAll); // Endpoint Definition GET to All category
router.get('/:name',categorysController.getById); // GET category by name 
router.post('/',categorysController.add); // POST new category
router.delete('/:name',categorysController.delete); // DELETE category by name 
router.put('/:name',categorysController.update); // PUT category by name (update)


module.exports = router;