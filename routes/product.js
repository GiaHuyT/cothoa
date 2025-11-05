const CategoryModel = require('../models/CategoryModel')
var ProductModel = require('../models/ProductModel')
const express = require('express')
const router = express.Router()
var multer = require('multer')

var prefix = Date.now()
const storage = multer.diskStorage({
  destination: (req,file, cb) => {
    cb(null, './public/images')
  },
  filename: (req,file,cb) => {
    const fileName =prefix + file.originalname
    cb(null, fileName)
  }
  })

  const upload = multer({storage: storage})
router.get('/', async(req,res) =>{
    var productList = await ProductModel.find({}).populate('category')
    res.render('category/index', {productList})
})

router.get('/add',async(req,res) => {
    var categoryList = await CategoryModel.find({});
    res.render('product/add', {categoryList})
})


router.get('/product', async(req,res) => {
    try {
        var products = await ProductModel.find({}).populate('category')
        res.status(200).json(products)
    } catch (err) {
        res,status(400).json({message: "Failed to fetch products", error: err.message})
    }

})

router.post('/product/add', async(req,res) => {
  try {
    await ProductModel.create(req.body)
    res.status(200).json("Create product succeed")
  } catch (err) {
    res.status(400).json("Failed to create a product")
  }
})
router.post('/add', upload.single('image'),async(req,res) => {
    try{
    var product =req.body
    product.image = prefix + "_" + req.file.originalname
    await ProductModel.create(product)
 
    res.redirect('product')
    } catch (err) {
        if (err.name = "ValidationError") {
            let InputError = {}
            for (let field in err.errors) {
                InputError[field] = err.errors[field].message;
            }
            res.render('product/add', { InputError, product })
        }
    }
})
router.post('/search', async (req, res) => {
  var keyword = req.body.keyword;
  var productList = await ProductModel.find({
    name: new RegExp(keyword, "i")
  }).populate('category');
  res.render('product/index', { productList });
});

router.get('/sort/asc', async (req, res) => {
  var productList = await ProductModel.find().sort({ name: 1 }).populate('category');
  res.render('product/index', { productList });
});

router.get('/sort/desc', async (req, res) => {
  var productList = await ProductModel.find().sort({ name: -1 }).populate('category');
  res.render('product/index', { productList });
});


module.exports = router