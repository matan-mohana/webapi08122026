const express = require('express');
const router = express.Router();
const usersController = require('../Controllers/users');


router.get('/',usersController.getAll); // Endpoint Definition GET to all Users
router.get('/:uid',usersController.getById); // GET user by id
router.post('/',usersController.add); // Endpoint Definition POST User
router.delete('/:uid',usersController.delete); // Delete User
router.put('/:uid',usersController.update); // PUT user by id (update)


module.exports = router;