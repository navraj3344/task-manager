const router = require("express").Router()
const ctrl = require("../controllers/taskController")
const auth = require("../middleware/authMiddleware")
const Task = require("../models/Task")

router.get("/GetList", auth, ctrl.getTasks)
router.post("/Insert", auth, ctrl.createTask)
router.put("/Update", auth, ctrl.updateTask)
router.delete("/Delete", auth, ctrl.deleteTask)
// router.post('/tasks', async(req, res) => {
//     try {
//         const task = await Task.create({ title: req.body.title })
//         res.json(task)
//     } catch {
//         res.status(500).json({ error: error.message })
//     }
// })

module.exports = router