const express = require('express');
const { home, createUser} = require('../controllers/userController.js');

const router = express.Router();

router.get('/', home);
router.post('/createuser', createUser);
router.get('/getallusers', require('../controllers/userController.js').getAllUsers);
router.delete('/deleteuser/:id', require('../controllers/userController.js').deleteUser);
router.put('/updateuser/:id', require('../controllers/userController.js').updateUser);
module.exports = router; 