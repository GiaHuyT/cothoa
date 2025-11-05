var express = require('express')
const { Schema, default: mongoose } = require('mongoose')

var router = express.Router()


var CategorySchema = Schema({
    name: {
        type: String
    },
    description: String
})

var CategoryModel = mongoose.model("Category", CategorySchema)

module.exports = CategoryModel