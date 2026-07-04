const mongoose = require("mongoose")

const taskSchema = new mongoose.Schema({
    name:
    {
        type: String,
        maxLength: 50,
        require: true
    },
    description: String,

    assignedTo:
    [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User"
        }
    ],

    dueDate: Date,

    priority:
    {
        type: Number,
        enum: [0, 1, 2], //0=low; 1=Medium, 2=high
        default: 0
    },

    completed:
    {
        type: Boolean,
        default: false
    }
}, { timestamps: true})

module.exports = mongoose.model("Task", taskSchema)