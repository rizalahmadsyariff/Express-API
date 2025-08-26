const express = require('express')
const bodyParser = require('body-parser');
const usersRoutes = require('./src/routes/users.js')
const middlewareLogRequest = require('./src/middleware/log.js')
require('dotenv').config()
const app = express()

const PORT = process.env.PORT || 5000

app.use(express.urlencoded())
app.use(middlewareLogRequest)
app.use(express.json());

app.use((req, res, next) => {
    console.log('middleware ke 2');
    next() 
})

app.use('/users', usersRoutes)
// const port = 4000
app.listen(PORT, () => {
    console.log(`Server berlajan di prot ${PORT}`);
    
})