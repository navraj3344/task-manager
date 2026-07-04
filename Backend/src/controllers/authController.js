const User = require("../models/User")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const crypto = require("crypto")

//LOGIN
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body

    const user = await User.findOne({ email })
    if(!user) return res.status(400).json({ message: "Invalid credentials" })

    const isMatch = await bcrypt.compare(password, user.password)
    if(!isMatch) return res.status(400).json({ message: "Invalid credentials "})

    const token = jwt.sign(
        {
            userId: user._id},
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
    )
    res.json({ token })
    } catch (err) {
        res.status(500).json({ message: "server error", error: err.message })
    }
}

//REGISTER
exports.register = async (req, res) => {
    const data = req.body
    
    const exists = await User.findOne({ email: data.email })
    if (exists) return res.status(400).json({ message: "Email exists "})

    const hashed = await bcrypt.hash(data.password, 10)

    const user = await User.create({ ...data, password: hashed })

    res.json({ message: "User created" })
}

//FORGOT PASSWORD
exports.sendResetCode = async (req, res) => {
    const { email } = req.body

    const user = await User.findOne({ email })
    if(!user) return res.status(400).json({ message: "User not found" })

        const code = crypto.randomBytes(32).toString("hex")

        user.resetPasswordCode = code
        user.resetPasswordExpires = Date.now() + 10 * 60 * 1000

        await user.save()

        const link = ` ${process.env.CLIENT_URL}/ResetPassword/${code}`

        console.log("Reset Link: ", link);
        res.json({ message: "Reset Link sent" })        
}

//VALIDATE CODE
exports.validateResetCode = async (req, res) => {
    const { code } = req.params

    const user = await User.findOne({ resetPasswordCode: code })

    if(!user) return res.status(400).json({ message: "Invalid Code" })

    if(user.resetPasswordExpires < Date.now())
        return res.status(400).json({ message: "code expired" })

    res.json({ message: "valid" })
}

//RESET PASSWORD
exports.resetPassword = async (req, res) => {
    const { code, password } = req.body

    const user = await User.findOne({ resetPasswordCode: code })

    if(!user) return res.status(400).json({ message: "Invalid code" })

    if(user.resetPasswordExpires < Date.now())
    return res.status(400).json({ message: "expired" })

    user.password = await bcrypt.hash(password, 10)
    user.resetPasswordCode = null

    await user.save()
    res.json({ message: "password reset successful"})
}

//GET CURRENT USER
exports.getCurrentUser = async(req, res) => {

    const user = await User.findById(req.userId).select("-password")
    if(!user) return res.status(404).json({ message: "User not found" })
        res.json({ user })
}

//UPDATE CURRENT USER
exports.updateCurrentUser = async(req, res) => {
    try {
        const updates = req.body
        const user = await User.findByIdAndUpdate(
            req.user.userId,
            updates,
            { new: true, runValidators: true }
        ).select("-password")

        if(!user) {
            return res.status(404).json({ message: "User not found" })
        }
            res.json({ message: "User updated", user })
    } catch (error) {
        res.status(500).json({ message: "server error" })
    }
}