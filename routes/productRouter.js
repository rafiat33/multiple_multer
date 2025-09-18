const {addProduct, getAll, getOne, update} = require('../controllers/productController');

const upload = require('../middleware/multer');

const router = require('express').Router();

router.post('/product', upload.array('images',5), addProduct);
router.get('/products',getAll);
router.get('/product/:productId', getOne);
router.put('/product/:productId', upload.single("profileImage"),update);
//router.delete('/product/:productId', deleteproduct);

module.exports = router