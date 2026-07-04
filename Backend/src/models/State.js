const mongoose = require("mongoose")

const stateSchema = new mongoose.Schema({
    name:
    {
        type: String,
        maxlength: 50
    },
    countryID:
    {
        type: mongoose.Schema.Types.ObjectId, ref: "Country" }
    }, { timestamps: true })

module.exports = mongoose.model("State", stateSchema)