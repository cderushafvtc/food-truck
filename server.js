const express = require('express')
const app = express()
const port = 3000

// Middleware
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(express.static('public'))

// API Routes
app.use('/api/v1/menu', require('./routes/api/v1/menu'))
app.use('/api/v1/events', require('./routes/api/v1/events'))

// Page Routes
app.use(require('./routes/pages/index'))

app.listen(port, () => console.log(`http://localhost:${port}/`))