let express = require('express');
let router = express.Router();
let userController = require('../controllers/users-controller')
let validation = require('../helper/validation')
// http://localhost:5001/users/login
router.post('/login',userController.userLogin);
router.post('/adduser',  validation.userValidation ,userController.addUserDetail);
router.get('/getuser',userController.getUserDetail);
router.get('/user/:uid', userController.getUserByIdDetail);
router.put('/updateuser/:uid', userController.updateUserDetail);

module.exports= router;
