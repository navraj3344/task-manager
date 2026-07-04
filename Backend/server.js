const express = require("express")
const cors = require("cors")
const dotenv = require("dotenv")
const connectDB = require("./src/config/db.js")

dotenv.config()
connectDB()

const app = express()

app.use(cors())
app.use(express.json())

app.use("/api/UserManagement", require("./src/routes/authRoutes"))

app.use("/api/CityManagement", require("./src/routes/locationRoutes"))

app.use("/api/TaskManagement/Task", require("./src/routes/taskRoutes"))

app.get("/test", (req, res) => {
    res.send("API is running successfully...")
})

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
    console.log(`server running on port ${PORT}` );
    
})