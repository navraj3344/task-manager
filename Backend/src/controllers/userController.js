const User = require("../models/User")
const user = require("../models/User")
const bcrypt = require("bcryptjs")

//GET CURRENT USER
exports.getCurrentUser = async(req, res) => {
    const user = await User.findById(req, userId).select("-password")
    res.json(user)
}

//UPDATE CURRENT USER
exports.updateCurrentUser = async(req, res) => {
    const user = await User.findById(req.userId)

    if(!user) return res.status(404).json({ message: "user not found" })

        const {
            firstName,
            lastName,
            email,
            password,
            updatePassword
        } = req.body

        user.firstName = firstName
        user.lastName = lastName
        user.email = email

        if(updatePassword && password) {
            user.password = await bcrypt.hash(password, 10)
        }

        await user.save()
        res.json({ message: "updated successfully" })
}

//CHECK FOR DUPLICATE EMAIL
exports.checkDuplicateEmail = async (req, res) => {
    const { email } = req.body

    const exists = await User.findOne({ email })
    if(exists) return res.status(409).json({ message: "Duplicate email" })
        res.json({ message: "OK"})
}

//USER LIST
exports.getUsers = async (req, res) => {
    const users = await User.find().select("-password")
    res.json(users)
}

//DELETE USER
exports.deleteUser = async (req, res) => {
    try {

        if(req.user.userId !== req.params.id) {
            return res.status(403).json({ message: "forbidden" })
        }

        const user = await User.findByIdAndDelete(req.params.id)

        if (!user) {
            return res.status(404).json({ message: "User not found" })
        }
        res.json({ message: "User deleted successfully" })
    } catch (err) {
        res.status(500).json({ message: "server error", error: err.message })
    }
}

//UPDATING USER
exports.updateUser = async (req, res) => {
    try {
        const userId = req.params.id;

        const updatedUser = await User.findByIdAndUpdate(
            userId,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedUser) {
            return res.status(404).json({ message: "User not found" });
        }

        res.json({
            message: "User updated successfully",
            user: updatedUser
        });

    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
};