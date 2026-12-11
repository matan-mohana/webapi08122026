const express = require('express'); // Import\Conect express lib
const router = express.Router(); // Create router Object
const usersController = require('../Controllers/users');



router.get('/',usersController.getAll); // Endpoint Definition GET to all Users

router.get('/:id',usersController.getById); // GET user by id

router.post('/',usersController.add); // Endpoing Definition POST User

router.delete('/:id',usersController.delete); // Delete User

router.put('/:id',usersController.update); // PUT user by id (update)


module.exports = router;