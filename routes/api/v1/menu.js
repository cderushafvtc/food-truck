const router = require('express').Router()
const { getCollection, ObjectId } = require('../../../dbconnect')

let collection = null

const getMenuCollection = async () => {
    if (!collection) collection = await getCollection('food-truck', 'menu')
    return collection
}

// GET all menu items
router.get('/', async (_, response) => {
    const collection = await getMenuCollection()
    const found = await collection.find().toArray()
    if (found) response.send(found)
    else response.send({ error: { message: 'Could not retrieve menu items' } })
})

// GET a specific menu item by ID
router.get('/:id', async (request, response) => {
    const { id } = request.params
    const collection = await getMenuCollection()
    const found = await collection.findOne({ _id: new ObjectId(id) })
    if (found) response.send(found)
    else response.send({ error: { message: `Could not find menu item with id: ${id}` } })
})

// POST a new menu item
router.post('/', async (request, response) => {
    const { name, description, price, image } = request.body
    const collection = await getMenuCollection()
    const { acknowledged, insertedId } = await collection.insertOne({ name, description, price, image })
    response.send({ acknowledged, insertedId })
})

module.exports = router