const express = require('express');
const router = express.Router();
const CategoryModel = require('../models/CategoryModel');
const { checkLoginSession, checkSingleSession, checkMultipleSessions } = require('../middlewares/auth');

router.get('/', checkMultipleSessions(['admin', 'user']), async (req, res) => {
  try {
    const categoryList = await CategoryModel.find({});
    res.render('category/index', { categoryList });
  } catch (err) {
    console.error(err);
    res.status(500).send('Error loading categories');
  }
});


router.get('/delete/:id', async (req, res) => {
  try {
    const id = req.params.id;
    await CategoryModel.findByIdAndDelete(id);
    res.redirect('/category'); 
  } catch (err) {
    console.error(err);
    res.status(500).send('Error deleting category');
  }
});


router.get('/add', checkSingleSession, (req, res) => {
  res.render('category/add');
});


router.post('/add', async (req, res) => {
  try {
    const category = req.body;
    await CategoryModel.create(category);
    res.redirect('/category');
  } catch (err) {
    console.error(err);
    res.status(500).send('Error adding category');
  }
});


router.get('/edit/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const category = await CategoryModel.findById(id);
    res.render('category/edit', { category });
  } catch (err) {
    console.error(err);
    res.status(500).send('Error loading edit page');
  }
});


router.post('/edit/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const data = req.body;
    await CategoryModel.findByIdAndUpdate(id, data);
    res.redirect('/category');
  } catch (err) {
    console.error(err);
    res.status(500).send('Error updating category');
  }
});

router.get('/detail/:id', async(req,res) => {
  var id = req.params.id
  const productList = await ProductModel.find({category:id})
  res.render('product/index', {productList})
})

module.exports = router;
