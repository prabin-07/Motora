const express = require('express')
const router = express.Router()
const {login,logout,register,refresh} = require("../controller/userController")

router.post("/login",login)
router.post("/register",register)
router.post("/refresh",refresh)
router.post("/logout",logout)

module.exports = router