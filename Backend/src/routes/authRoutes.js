const express = require("express")
const router = express.Router()
const User = require("../models/User")
const auth = require("../controllers/authController")
const authMiddleware = require("../middleware/authMiddleware")
const bcrypt = require("bcryptjs")
const userController = require("../controllers/userController")

//GET all users from mongodb
router.get("/user", async (req, res) => {
    try {
        const users = await User.find().select("-password")
        res.json(users)
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

//POST register a new user
router.post("/Register", async(req, res) => {
    try {
        const { firstName, lastName, email, password, address, country, state, city, zip } = req.body
        
        //check if  user already exists
        const existingUser = await User.findOne({ email })
        if(existingUser) return res.status(400).json({ message: "user already exist" })

        //HASH Password
        const hashedPassword = await bcrypt.hash(password, 10)

        //create new user
        const newUser = new User({ firstName, lastName, email, password: hashedPassword, address, country, state, city, zip })
        await newUser.save()

        res.status(201).json({ message: "User registered successfully", user: { _id: newUser._id, firstName: newUser.firstName,
        lastName: newUser.lastName,
        email: newUser.email,
        address: newUser.address,
        country: newUser.country,
        state: newUser.state,
        city: newUser.city,
        zip: newUser.zip
    } })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

//keep existing routes
router.post("/Login", auth.login)
router.get("/CurrentUser/GetModel", authMiddleware, auth.getCurrentUser)
router.put("/CurrentUser/update", authMiddleware, auth.updateCurrentUser)
router.post("/ForgotPassword/sendResetPasswordCode", auth.sendResetCode)
router.get("/ForgotPassword/validateResetPasswordCode/:code", auth.validateResetCode)
router.post("/ForgotPassword/ResetPassword", auth.resetPassword)

//DELETE USER
router.delete("/user/:id", authMiddleware, async(req, res) => {
    try {
        const userId = req.params.id

        //find and delete user
        const deletedUser = await User.findByIdAndDelete(userId)

        if(!deletedUser) {
            return res.status(404).json({ message: "User not found" })
        }
        res.json({ message: "user deleted successfully", user: deletedUser })
    } catch (err) {
            res.status(500).json({error: err.message })
        }
})

//UPDATE USER
router.put("/user/:id", userController.updateUser)

module.exports = router