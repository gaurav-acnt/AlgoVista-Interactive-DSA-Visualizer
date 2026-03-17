const express = require("express")
const cors = require("cors")

const visualizeRoutes = require("./routes/visualizeRoutes")
const algorithmRoutes = require("./routes/algorithmRoutes");

const app = express()

app.use(cors())
app.use(express.json())

app.use("/api/visualize", visualizeRoutes)
app.use("/api/algorithms", algorithmRoutes);

const PORT = 5000

app.listen(PORT, () => {
 console.log(`Server running on port ${PORT}`)
})
