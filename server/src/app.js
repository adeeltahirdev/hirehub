const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const rateLimit = require('express-rate-limit')

const app = express()

app.use(helmet())

app.use(cors({
    origin: 'http://localhost:5173'
}))

app.use(express.json())

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: 'draft-7',
    legacyHeaders: false
})

app.use(limiter)

app.get('/api/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'API is healthy and running'
    })
})

module.exports = app
