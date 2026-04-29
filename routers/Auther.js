const express = require('express')
const router = express.Router()
const AuthController = require('../controllers/Auther-controller');

router.get('/authlist', AuthController.getAutherDetail)

// Matches other admin POST routes (category/addcat, post/addpost): no JWT so the SPA works without a stored token.
router.post('/addauth', AuthController.addAutherDetail)

router.put('/updateauth/:cid',AuthController.updateAutherDetail)

router.delete('/deleteauth/:cid',AuthController.deleteAutherDetail)

module.exports = router;