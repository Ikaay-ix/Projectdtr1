require('dotenv').config()
const express = require('express')
const app = express()
const port = process.env.PORT || 3001
const { connectDB } = require('./config/db')
connectDB()
const cors = require('cors')
app.use(cors())
app.use(express.json())
const userRoutes = require('./routes/userRoute')
app.use('/', userRoutes)

app.listen(port, () => {
  console.log(`Server is running on ${port}`);
});