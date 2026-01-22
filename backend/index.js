const connectToMongo = require('./db');
const  config = require('./config');
const express = require('express')
const cors = require('cors')
connectToMongo();
const app = express()
const port = config.db_port

app.use(express.json());  
app.use(cors())
app.use('/api/auth',require('./routes/auth'))
app.use('/api/notes',require('./routes/notes'))

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})