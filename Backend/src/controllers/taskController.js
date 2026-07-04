const Task = require("../models/Task")

//GET LIST
exports.getTasks = async (req, res) => {
    const tasks = await Task.find()
    .populate("assignedTo", "firstName lastName")
    res.json(tasks)
}

//CREATE
exports.createTask = async (req, res) => {
    try {
        const task = await Task.create({
            title: req.body.title,
            description: req.body.description,
            assignedTo: req.user.userId
        });

        res.json(task);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

//UPDATE
exports.updateTask = async (req, res) => {
    const task = await Task.findByIdAndUpdate(
        req.body._id,
        req.body,
        {new: true }
    )
    res.json(task)
}

//DELETE
exports.deleteTask = async (req, res) => {
    await Task.findByIdAndDelete(req.params.id)
    res.json({message: "deleted" })
}