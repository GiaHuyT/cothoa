const express = require('express');
const router = express.Router();
var bcryptjs =require('bcryptjs')
const UserModel = require('../models/UserModel');


const salt = 8


router.get('/register', async(req,res) =>{
    res.render('auth/register', {layout: "register_layout"})
})

router.post('/register', async (req,res)=> {
        try {
            var userRegistration = req.body
            var hashPassword = bcrypt.hashSync(userRegistration.password,salt)

            var user = {
                username: userRegistration.username,
                password: hashPassword,
                role: 'user'
            }
            await UserModel.create(user)
            req.redirect('/auth/login')
        } catch(err) {
            res.send(err)
        }
})

router.post('/login', async (req,res) => {
    try {
    var userLogin = req.body
    var user = UserModel.findOne({username: userLogin.username})
    var hash = bcrypt.compareSync(userLogin.password, user.password)
    req.session.role = user.role
    if (user.role == 'admin') {
        res.redirect('/admin')
    } else {
        res.redirect('/user')
    }
    if (hash) {
        req.session.username = user.username
        res.redirect('/')
    } else {
        res.redirect('/auth/login')
    }
}catch (err) {
    res.send(err)
}
    
})

router.get('/logout', async (req,res) => {
    req.session.destroy()
    res.redirect('/auth/login')
})

module.exports = router