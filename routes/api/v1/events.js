const router = require('express').Router()
const { getCollection, ObjectId } = require('../../../dbconnect')

let collection = null

const getEventsCollection = async () => {
    if (!collection) collection = await getCollection('food-truck', 'events')
    return collection
}

// GET all events
router.get('/', async (_, response) => {
    const collection = await getEventsCollection()
    const found = await collection.find().toArray()
    if (found) response.send(found)
    else response.send({ error: { message: 'Could not retrieve events' } })
})

// GET a specific event by ID
router.get('/:id', async (request, response) => {
    const { id } = request.params
    const collection = await getEventsCollection()
    const found = await collection.findOne({ _id: new ObjectId(id) })
    if (found) response.send(found)
    else response.send({ error: { message: `Could not find event with id: ${id}` } })
})

// POST a new event
router.post('/', async (request, response) => {
    const { name, location, date, time } = request.body
    const collection = await getEventsCollection()
    const { acknowledged, insertedId } = await collection.insertOne({ name, location, date, time })
    response.send({ acknowledged, insertedId })
})

module.exports = router