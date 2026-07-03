const express = require('express')
const aiRoutes = require('./routes/ai.routes')
const cors = require("cors");


const app = express()

//Middleware for body [if not body is undefined]
app.use(cors());
app.use(express.json())

//test route
app.get('/',(req, res) =>{
    res.send('Hello World')
})

app.use('/ai',aiRoutes)

module.exports = app