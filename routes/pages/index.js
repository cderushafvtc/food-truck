const router = require('express').Router()
const path = require('path')
const root = path.join(__dirname, '..', '..', 'public')

router.get('/', (_, response) => response.sendFile('index.html', { root }))
router.get('/event/:eventId', (_, response) => response.sendFile('event.html', { root }))
router.get('/admin', (_, response) => response.sendFile('admin.html', { root }))

module.exports = router