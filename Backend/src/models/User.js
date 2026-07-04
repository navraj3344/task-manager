const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    firstName: String,
    lastName: String,
    email: { type: String, unique: true},
    password: String,
    address: String,
    country: String,
    state: String,
    city: String,
    zip: String,

    resetPasswordCode: String,
    resetPasswordExpires: Date,
}, { timestamps: true})

module.exports = mongoose.model("User", userSchema)