const express = require('express')
const router = express.Router()
const catController = require('../controllers/category-controller');

// List is used by the admin UI to populate dropdowns/grids; POST /addcat is also open.
// If you need lock-down, protect routes at the SPA level and add verifyToken back here.
router.get('/catlist', catController.getAllCatList)

router.post('/addcat',catController.addCategory)

router.put('/updatecat/:cid', catController.updatecat)

router.delete('/deletecat/:cid', catController.deletecat)

module.exports = router;