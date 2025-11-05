var express = require('express')
const { Schema, default: mongoose } = require('mongoose')
var router = express.Router()


var ProductSchema = Schema({
    name: { 
        type: String,
        minLength: [3, 'Product should be at least 3 letters long'],
        maxLength: 10
    },
    price: {
        type: Number,
        min: [0, "Can't be 0"],
        max: 100
    },
    image: String,
    category: {
        type: mongoose.SchemaTypes.ObjectId,
        ref: "Category"
    }
})

var ProductModel = mongoose.model("products", ProductSchema)
module.exports = ProductModel