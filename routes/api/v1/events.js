const router = require('express').Router()
const { getCollection, ObjectId } = require('../../../dbconnect')

let collection = null

const getEventsCollection = async () => {
    if (!collection) collection = await getCollection('food-truck', 'events')
    return collection
}

// ROUTE 1: Get all events from the database
router.get('/', async (_, response) => {
    const collection = await getEventsCollection()
    const found = await collection.find().toArray()
    if (found) response.send(found)
    else response.send({ error: { message: 'Could not retrieve events' } })
})

// ROUTE 2: Get a specific event by ID
router.get('/:id', async (request, response) => {
    const { id } = request.params
    const collection = await getEventsCollection()
    const found = await collection.findOne({ _id: new ObjectId(id) })
    if (found) response.send(found)
    else response.send({ error: { message: `Could not find event with id: ${id}` } })
})

// ROUTE 3: Post a new event (takes name, location, date, and time in the request body and inserts a new event into database)
router.post('/', async (request, response) => {
    const { name, location, date, time } = request.body
    const collection = await getEventsCollection()
    const { acknowledged, insertedId } = await collection.insertOne({ name, location, date, time })
    response.send({ acknowledged, insertedId })
})

module.exports = router