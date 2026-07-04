const mongoose = require("mongoose")

const citySchema = new mongoose.Schema({
    name:
    {
        type: String,
        maxlength: 50
    },
    stateId:
    {
        type: mongoose.Schema.Types.ObjectId, ref: 
        "state"
    },
    zipCodes: [String]
}, {timestamps: true})

module.exports = mongoose.model("City", citySchema)