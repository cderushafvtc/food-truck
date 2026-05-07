const router = require('express').Router()
const { getCollection, ObjectId } = require('../../../dbconnect')

let collection = null

const getMenuCollection = async () => {
    if (!collection) collection = await getCollection('food-truck', 'menu')
    return collection
}

// ROUTE 1: Get all menu items from the database
router.get('/', async (_, response) => {
    const collection = await getMenuCollection()
    const found = await collection.find().toArray()
    if (found) response.send(found)
    else response.send({ error: { message: 'Could not retrieve menu items' } })
})

// ROUTE 2:Get a specific menu item by ID
router.get('/:id', async (request, response) => {
    const { id } = request.params
    const collection = await getMenuCollection()
    const found = await collection.findOne({ _id: new ObjectId(id) })
    if (found) response.send(found)
    else response.send({ error: { message: `Could not find menu item with id: ${id}` } })
})

// ROUTE 3: Post a new menu item (takes name, description, price, and image URL in the request body and inserts a new menu item into database)
router.post('/', async (request, response) => {
    const { name, description, price, image } = request.body
    const collection = await getMenuCollection()
    const { acknowledged, insertedId } = await collection.insertOne({ name, description, price, image })
    response.send({ acknowledged, insertedId })
})

module.exports = router