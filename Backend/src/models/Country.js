const mongoose = require("mongoose")

const countrySchema = new mongoose.Schema({
    name:
    {
        type: String,
        unique: true,
        maxlength: 50 }
    },
    {
        timestamps: true 
    })

module.exports = mongoose.model("Country", countrySchema)